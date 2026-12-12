import express, { type Express, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { MongoClient, ObjectId } from 'mongodb';

dotenv.config();

const app: Express = express();
const port = Number(process.env.PORT) || 4000;

// Middleware
app.use(express.json());
app.use(cors());

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.11lda7p.mongodb.net/`;
const client = new MongoClient(uri);

const db = client.db('hireloop_DB');
const usersCollection = db.collection('user');
const jobsCollection = db.collection('jobs');
const applicationsCollection = db.collection('applications');
const savedJobsCollection = db.collection('saved_jobs');
const paymentsCollection = db.collection('payments');
const seekersCollection = db.collection("seekers")
  const companiesCollection = db.collection("companies")

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('You successfully connected to MongoDB!');
    return client;
  } catch (err) {
    console.error('MongoDB connection error:', err);
    throw err;
  }
}

function parseObjectId(id: string | string[]): ObjectId | null {
  if (typeof id !== 'string' || !ObjectId.isValid(id)) return null;
  return new ObjectId(id);
}

function parseSalaryNumber(val: unknown): number | null {
  if (val === undefined || val === null || val === '') return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

const APPLICATION_STATUSES = [
  'New',
  'Reviewing',
  'Interviewing',
  'Hired',
  'Rejected',
] as const;

type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

function isApplicationStatus(value: unknown): value is ApplicationStatus {
  return (
    typeof value === 'string' &&
    APPLICATION_STATUSES.includes(value as ApplicationStatus)
  );
}

// Health check
app.get('/', (req: Request, res: Response) => {
  res.send('Hireloop is running...');
});

// Users
app.get('/user', async (req: Request, res: Response) => {
  try {
    const users = await usersCollection.find().toArray();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Update seeker profile & professional details (by Mongo _id or string id field)
app.patch('/user/:id/profile', async (req: Request, res: Response) => {
  try {
    const rawId = String(req.params.id ?? '').trim();
    if (!rawId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const filter = ObjectId.isValid(rawId)
      ? { $or: [{ _id: new ObjectId(rawId) }, { id: rawId }] }
      : { id: rawId };

    const { name, email, headline, bio, skills } = req.body;
    const updates: Record<string, unknown> = { updatedAt: new Date() };

    if (typeof name === 'string') updates.name = name.trim();
    if (typeof email === 'string') updates.email = email.trim();
    if (typeof headline === 'string') updates.headline = headline.trim();
    if (typeof bio === 'string') updates.bio = bio.trim();
    if (Array.isArray(skills)) {
      updates.skills = skills
        .map((s) => String(s).trim())
        .filter(Boolean);
    }

    const updatedUser = await usersCollection.findOneAndUpdate(
      filter,
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Update seeker resume metadata
app.patch('/user/:id/resume', async (req: Request, res: Response) => {
  try {
    const rawId = String(req.params.id ?? '').trim();
    if (!rawId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const filter = ObjectId.isValid(rawId)
      ? { $or: [{ _id: new ObjectId(rawId) }, { id: rawId }] }
      : { id: rawId };

    const { resumeName, resumeMeta, resumeUrl } = req.body;

    const updatedUser = await usersCollection.findOneAndUpdate(
      filter,
      {
        $set: {
          resume: resumeName
            ? {
                name: String(resumeName).trim(),
                meta: resumeMeta ? String(resumeMeta).trim() : '',
                url: resumeUrl ? String(resumeUrl).trim() : null,
                updatedAt: new Date(),
              }
            : null,
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update resume' });
  }
});

// Get all jobs (optional ?recruiterId= or ?status=)
app.get('/jobs', async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = {};

    if (typeof req.query.recruiterId === 'string' && req.query.recruiterId.trim()) {
      filter.recruiterId = req.query.recruiterId.trim();
    }

    if (typeof req.query.status === 'string' && req.query.status.trim()) {
      filter.status = req.query.status.trim();
    }

    const jobs = await jobsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// Get single job by ID
app.get('/jobs/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid job ID' });
    }

    const job = await jobsCollection.findOne({ _id: objectId });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// Create a new job post
app.post('/jobs', async (req: Request, res: Response) => {
  try {
    const {
      title,
      companyName,
      category,
      jobType,
      isRemote,
      location,
      deadline,
      minSalary,
      maxSalary,
      frequency,
      responsibilities,
      qualifications,
      recruiterId,
    } = req.body;

    if (!title?.trim() || !companyName?.trim() || !location?.trim()) {
      return res.status(400).json({
        error: 'Title, companyName, and location are required.',
      });
    }

    const now = new Date();
    const newJob = {
      title: String(title).trim(),
      companyName: String(companyName).trim(),
      category: String(category ?? 'Engineering & Tech').trim(),
      jobType: String(jobType ?? 'Full-time').trim(),
      isRemote: Boolean(isRemote),
      location: String(location).trim(),
      deadline: deadline ? String(deadline).trim() : null,
      minSalary: parseSalaryNumber(minSalary),
      maxSalary: parseSalaryNumber(maxSalary),
      frequency: String(frequency ?? 'per hour').trim(),
      responsibilities: String(responsibilities ?? '').trim(),
      qualifications: String(qualifications ?? '').trim(),
      recruiterId: recruiterId ? String(recruiterId).trim() : null,
      applicantsCount: 0,
      status: 'Active',
      createdAt: now,
      updatedAt: now,
    };

    const result = await jobsCollection.insertOne(newJob);

    res.status(201).json({
      _id: result.insertedId,
      ...newJob,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// Update an existing job post
app.patch('/jobs/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid job ID' });
    }

    const allowedFields = [
      'title',
      'companyName',
      'category',
      'jobType',
      'isRemote',
      'location',
      'deadline',
      'minSalary',
      'maxSalary',
      'frequency',
      'responsibilities',
      'qualifications',
      'status',
    ] as const;

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (field === 'isRemote') {
          updates[field] = Boolean(req.body[field]);
        } else if (field === 'minSalary' || field === 'maxSalary') {
          updates[field] = parseSalaryNumber(req.body[field]);
        } else if (typeof req.body[field] === 'string') {
          updates[field] = req.body[field].trim();
        } else {
          updates[field] = req.body[field];
        }
      }
    }

    updates.updatedAt = new Date();

    const updatedJob = await jobsCollection.findOneAndUpdate(
      { _id: objectId },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!updatedJob) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(updatedJob);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

// Delete a job post
app.delete('/jobs/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid job ID' });
    }

    const result = await jobsCollection.deleteOne({ _id: objectId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

// Saved Jobs (Seeker bookmarks)
app.get('/saved-jobs', async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.userId === 'string' && req.query.userId.trim()) {
      filter.userId = req.query.userId.trim();
    }

    const saved = await savedJobsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch saved jobs' });
  }
});

app.post('/saved-jobs', async (req: Request, res: Response) => {
  try {
    const { userId, jobId, title, company, category, location, compensation } =
      req.body;

    if (!String(jobId ?? '').trim() || !String(title ?? '').trim()) {
      return res.status(400).json({ error: 'jobId and title are required.' });
    }

    const doc = {
      userId: userId ? String(userId).trim() : null,
      jobId: String(jobId).trim(),
      title: String(title).trim(),
      company: String(company ?? '').trim(),
      category: String(category ?? 'Engineering').trim(),
      location: String(location ?? '').trim(),
      compensation: String(compensation ?? 'Negotiable').trim(),
      createdAt: new Date(),
    };

    const result = await savedJobsCollection.insertOne(doc);
    res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save job' });
  }
});

app.delete('/saved-jobs/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid saved job ID' });
    }

    const result = await savedJobsCollection.deleteOne({ _id: objectId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Saved job not found' });
    }

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to remove saved job' });
  }
});

// Get all applications (optional ?jobId=, ?applicantId=, or ?status=)
app.get('/applications', async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = {};

    if (typeof req.query.jobId === 'string' && req.query.jobId.trim()) {
      filter.jobId = req.query.jobId.trim();
    }

    if (
      typeof req.query.applicantId === 'string' &&
      req.query.applicantId.trim()
    ) {
      filter.applicantId = req.query.applicantId.trim();
    }

    if (typeof req.query.status === 'string' && req.query.status.trim()) {
      filter.status = req.query.status.trim();
    }

    const applications = await applicationsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// Get single application by ID
app.get('/applications/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid application ID' });
    }

    const application = await applicationsCollection.findOne({ _id: objectId });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch application' });
  }
});

// Create a new application & increment job's applicantsCount
app.post('/applications', async (req: Request, res: Response) => {
  try {
    const {
      jobId,
      applicantId,
      candidateName,
      email,
      role,
      department,
      location,
      experience,
      matchScore,
      resumeUrl,
      coverNote,
    } = req.body;

    if (!jobId || !String(jobId).trim()) {
      return res.status(400).json({ error: 'jobId is required.' });
    }

    if (!String(candidateName ?? '').trim() || !String(email ?? '').trim()) {
      return res
        .status(400)
        .json({ error: 'candidateName and email are required.' });
    }

    const jobObjectId = parseObjectId(String(jobId).trim());
    if (!jobObjectId) {
      return res.status(400).json({ error: 'Invalid jobId.' });
    }

    const job = await jobsCollection.findOne({ _id: jobObjectId });
    if (!job) {
      return res.status(404).json({ error: 'Referenced job not found.' });
    }

    const parsedScore = Number(matchScore);
    const now = new Date();

    const newApplication = {
      jobId: jobObjectId.toString(),
      applicantId: applicantId ? String(applicantId).trim() : null,
      candidateName: String(candidateName).trim(),
      email: String(email).trim(),
      role: String(role ?? job.title ?? '').trim(),
      department: String(department ?? job.category ?? '').trim(),
      location: String(location ?? job.location ?? '').trim(),
      experience: String(experience ?? '0 years').trim(),
      matchScore: Number.isFinite(parsedScore)
        ? Math.min(100, Math.max(0, Math.round(parsedScore)))
        : 80,
      resumeUrl: resumeUrl ? String(resumeUrl).trim() : null,
      coverNote: coverNote ? String(coverNote).trim() : '',
      status: 'New' as ApplicationStatus,
      createdAt: now,
      updatedAt: now,
    };

    const result = await applicationsCollection.insertOne(newApplication);

    await jobsCollection.updateOne(
      { _id: jobObjectId },
      { $inc: { applicantsCount: 1 } }
    );

    res.status(201).json({
      _id: result.insertedId,
      ...newApplication,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit application' });
  }
});

// Update application status (e.g., New -> Reviewing -> Interviewing -> Hired / Rejected)
app.patch('/applications/:id/status', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid application ID' });
    }

    const { status } = req.body;
    if (!isApplicationStatus(status)) {
      return res.status(400).json({
        error: `Invalid status. Allowed values: ${APPLICATION_STATUSES.join(', ')}`,
      });
    }

    const updatedApplication = await applicationsCollection.findOneAndUpdate(
      { _id: objectId },
      { $set: { status, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );

    if (!updatedApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(updatedApplication);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update application status' });
  }
});

// Delete an application & decrement job's applicantsCount
app.delete('/applications/:id', async (req: Request, res: Response) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid application ID' });
    }

    const existing = await applicationsCollection.findOne({ _id: objectId });
    if (!existing) {
      return res.status(404).json({ error: 'Application not found' });
    }

    await applicationsCollection.deleteOne({ _id: objectId });

    const jobObjectId = parseObjectId(String(existing.jobId ?? ''));
    if (jobObjectId) {
      await jobsCollection.updateOne(
        { _id: jobObjectId, applicantsCount: { $gt: 0 } },
        { $inc: { applicantsCount: -1 } }
      );
    }

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete application' });
  }
});
// Update user role and/or account status (Admin)
app.patch('/user/:id/admin', async (req: Request, res: Response) => {
  try {
    const rawId = String(req.params.id ?? '').trim();
    if (!rawId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const filter = ObjectId.isValid(rawId)
      ? { $or: [{ _id: new ObjectId(rawId) }, { id: rawId }] }
      : { id: rawId };

    const { role, status } = req.body;
    const updates: Record<string, unknown> = { updatedAt: new Date() };

    if (typeof role === 'string' && role.trim()) {
      updates.role = role.trim();
    }

    if (typeof status === 'string' && status.trim()) {
      updates.status = status.trim();
    }

    const updatedUser = await usersCollection.findOneAndUpdate(
      filter,
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user account (Admin)
app.delete('/user/:id', async (req: Request, res: Response) => {
  try {
    const rawId = String(req.params.id ?? '').trim();
    if (!rawId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const filter = ObjectId.isValid(rawId)
      ? { $or: [{ _id: new ObjectId(rawId) }, { id: rawId }] }
      : { id: rawId };

    const result = await usersCollection.deleteOne(filter);
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ deleted: true, id: rawId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});
// Payments & Subscriptions
app.get('/payments', async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = {};

    if (typeof req.query.status === 'string' && req.query.status.trim()) {
      filter.status = req.query.status.trim();
    }

    if (typeof req.query.userEmail === 'string' && req.query.userEmail.trim()) {
      filter.userEmail = req.query.userEmail.trim();
    }

    const payments = await paymentsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

app.post('/payments', async (req: Request, res: Response) => {
  try {
    const {
      userId,
      userEmail,
      orgName,
      plan,
      amount,
      paymentMethod,
      status,
    } = req.body;

    if (!String(userEmail ?? '').trim() || !String(plan ?? '').trim()) {
      return res
        .status(400)
        .json({ error: 'userEmail and plan are required.' });
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
      return res.status(400).json({ error: 'Valid amount is required.' });
    }

    const validStatuses = ['Success', 'Pending', 'Failed'];
    const normalizedStatus = validStatuses.includes(String(status))
      ? String(status)
      : 'Success';

    const now = new Date();
    const randomSuffix = Math.floor(100000000 + Math.random() * 900000000);

    const newPayment = {
      userId: userId ? String(userId).trim() : null,
      userEmail: String(userEmail).trim(),
      orgName: String(orgName ?? 'Independent').trim(),
      plan: String(plan).trim(),
      amount: parsedAmount,
      paymentMethod: String(paymentMethod ?? 'Card').trim(),
      transactionId: `TXN-${randomSuffix}`,
      status: normalizedStatus,
      createdAt: now,
      updatedAt: now,
    };

    const result = await paymentsCollection.insertOne(newPayment);

    res.status(201).json({
      _id: result.insertedId,
      ...newPayment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to record payment' });
  }
});
interface AutoResumeData {
  headline?: unknown
  phone?: unknown
  location?: unknown
  experienceLevel?: unknown
  skills?: unknown[]
  education?: unknown
  summary?: unknown
  portfolioUrl?: unknown
}

interface SeekerRequestBody {
  userId?: unknown
  name?: unknown
  email?: unknown
  image?: unknown
  autoResume?: AutoResumeData
}

interface SeekerDocument {
  userId: unknown
  name: string
  email: string
  image: string | null
  role: "seeker"
  autoResume: {
    headline: string
    phone: string
    location: string
    experienceLevel: string
    skills: string[]
    education: string
    summary: string
    portfolioUrl: string
  }
  updatedAt: Date
}

interface CompanyRequestBody {
  userId?: unknown
  recruiterName?: unknown
  recruiterEmail?: unknown
  logo?: unknown
  companyName?: unknown
  companyWebsite?: unknown
  industry?: unknown
  companySize?: unknown
  headquarters?: unknown
  companyBio?: unknown
}

interface CompanyDocument {
  userId: unknown
  recruiterName: string
  recruiterEmail: string
  logo: string | null
  role: "recruiter"
  companyName: string
  companyWebsite: string
  industry: string
  companySize: string
  headquarters: string
  companyBio: string
  updatedAt: Date
}

// 1. Save or update Job Seeker profile + auto-resume data
app.post("/seekers", async (req: Request<Record<string, never>, unknown, SeekerRequestBody>, res: Response) => {
  try {
    const { userId, name, email, image, autoResume } = req.body

    if (!email || !name) {
      return res.status(400).json({ message: "Name and email are required." })
    }

    const normalizedEmail = String(email).trim().toLowerCase()
    const now = new Date()

    const seekerDoc: SeekerDocument = {
      userId: userId || null,
      name: String(name).trim(),
      email: normalizedEmail,
      image: image ? String(image).trim() : null,
      role: "seeker",
      autoResume: {
        headline: String(autoResume?.headline ?? "").trim(),
        phone: String(autoResume?.phone ?? "").trim(),
        location: String(autoResume?.location ?? "").trim(),
        experienceLevel: String(
          autoResume?.experienceLevel ?? "Fresher / Entry-Level"
        ).trim(),
        skills: Array.isArray(autoResume?.skills)
          ? autoResume.skills.map((s: unknown) => String(s).trim()).filter(Boolean)
          : [],
        education: String(autoResume?.education ?? "").trim(),
        summary: String(autoResume?.summary ?? "").trim(),
        portfolioUrl: String(autoResume?.portfolioUrl ?? "").trim(),
      },
      updatedAt: now,
    }

    await seekersCollection.updateOne(
      { email: normalizedEmail },
      {
        $set: seekerDoc,
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )

    return res.status(201).json({
      message: "Seeker profile saved successfully.",
      seeker: seekerDoc,
    })
  } catch (error) {
    console.error("POST /seekers error:", error)
    return res.status(500).json({ message: "Failed to save seeker profile." })
  }
})
// Optional: Fetch a seeker's auto-resume profile by email
app.get("/seekers/:email", async (req: Request<{ email: string }>, res: Response) => {
  try {
    const normalizedEmail = String(req.params.email).trim().toLowerCase()
    const seeker = await seekersCollection.findOne({ email: normalizedEmail })

    if (!seeker) {
      return res.status(404).json({ message: "Seeker profile not found." })
    }

    return res.json(seeker)
  } catch (error) {
    console.error("GET /seekers/:email error:", error)
    return res.status(500).json({ message: "Failed to load seeker profile." })
  }
})
// 2. Save or update Recruiter / Company profile
app.post("/companies", async (req: Request<Record<string, never>, unknown, CompanyRequestBody>, res: Response) => {
  try {
    const {
      userId,
      recruiterName,
      recruiterEmail,
      logo,
      companyName,
      companyWebsite,
      industry,
      companySize,
      headquarters,
      companyBio,
    } = req.body

    if (!recruiterEmail || !companyName) {
      return res
        .status(400)
        .json({ message: "Recruiter email and company name are required." })
    }

    const normalizedEmail = String(recruiterEmail).trim().toLowerCase()
    const now = new Date()

    const companyDoc: CompanyDocument = {
      userId: userId || null,
      recruiterName: String(recruiterName ?? "").trim(),
      recruiterEmail: normalizedEmail,
      logo: logo ? String(logo).trim() : null,
      role: "recruiter",
      companyName: String(companyName).trim(),
      companyWebsite: String(companyWebsite ?? "").trim(),
      industry: String(industry ?? "").trim(),
      companySize: String(companySize ?? "11–50").trim(),
      headquarters: String(headquarters ?? "").trim(),
      companyBio: String(companyBio ?? "").trim(),
      updatedAt: now,
    }

    await companiesCollection.updateOne(
      { recruiterEmail: normalizedEmail },
      {
        $set: companyDoc,
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )

    return res.status(201).json({
      message: "Company profile saved successfully.",
      company: companyDoc,
    })
  } catch (error) {
    console.error("POST /companies error:", error)
    return res.status(500).json({ message: "Failed to save company profile." })
  }
})
// Optional: Fetch all companies or a single recruiter's company profile
app.get("/companies", async (_req: Request, res: Response) => {
  try {
    const companies = await companiesCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray()
    return res.json(companies)
  } catch (error) {
    console.error("GET /companies error:", error)
    return res.status(500).json({ message: "Failed to load companies." })
  }
})

app.get("/companies/:email", async (req: Request<{ email: string }>, res: Response) => {
  try {
    const normalizedEmail = String(req.params.email).trim().toLowerCase()
    const company = await companiesCollection.findOne({
      recruiterEmail: normalizedEmail,
    })

    if (!company) {
      return res.status(404).json({ message: "Company profile not found." })
    }

    return res.json(company)
  } catch (error) {
    console.error("GET /companies/:email error:", error)
    return res.status(500).json({ message: "Failed to load company profile." })
  }
})

process.on('SIGINT', async () => {
  await client.close();
  process.exit(0);
});

async function startServer() {
  await connectToMongoDB();
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();