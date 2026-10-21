// Problem 3 —Trending Hashtag Counter
// Function Name Must be: countHashtags
// Clipzy একটি short-video app, যা Gen Z দের মধ্যে জনপ্রিয়। এটি একটি caption কতটা "trend-friendly" তা বুঝতে
// caption-এ থাকা hashtag গণনা করতে চায় এবং সবচেয়ে বড় hashtag খুঁজে বের করতে চায়। প্রতিটি hashtag হলো # দিয়ে 
// শুরু হওয়া একটি word।
// তোমার কাজ হলো এমন একটি function লেখা যা caption string স্ক্যান করে বলবে সেখানে কয়টি hashtag আছে এবং সবচেয়ে
//  বড় hashtag কোনটি (# চিহ্ন ছাড়া)।

// Input
// একটি string, caption, যেমনঃ "Loving this weather today #sunny #vibes #weekend"

// Output
// একটি Object, শেপ: { hashtagCount: Number, longestTag: String }
// hashtagCount → মোট কতগুলো word # দিয়ে শুরু হয়েছে

// Challenge
// Input String না হলে "Invalid" রিটার্ন করবে।
// longestTag → সবচেয়ে বড় hashtag-এর টেক্সট, # ছাড়া (length সমান হলে যেটা আগে আছে সেটা)
// কোনো hashtag না থাকলে longestTag হবে ""

// টিপস: caption-কে word এ ভাগ করার জন্য split(" ") ব্যবহার করো, তারপর প্রতিটা word startsWith("#") দিয়ে চেক করো।


function countHashtags(caption) {

    if (typeof caption !== "string") {
        return "Invalid";
    }

    const captionArray = caption.split(" ");

    const hashtags = captionArray.filter(word => word.startsWith("#"));

    const hashtagCount = hashtags.length;
    const cleanTags = hashtags.map(word => word.slice(1));
    const longestHashtag = cleanTags.reduce((longest, word) => {
        return word.length > longest.length ? word : longest;}, "");
    
    return {
        hashtagCount: hashtagCount,
        longestTag: longestHashtag,
    };
}


let caption1 = "Loving this weather today #sunny #vibes #weekend";
let caption2 ="Good Morning everyone";
let caption3 = "";
let caption4 ="My fav animals #cat #dog #squirrel";
let caption5 ="Testing ##hello #world";
let caption6 ="Testing #";
let caption7 =  "Hello   #cat    #elephant";
let caption8 = "My #day2 #day2026";
let caption9 = null;

console.log(countHashtags(caption1));
console.log(countHashtags(caption2));
console.log(countHashtags(caption3));
console.log(countHashtags(caption4));
console.log(countHashtags(caption5));
console.log(countHashtags(caption6));
console.log(countHashtags(caption7));
console.log(countHashtags(caption8));
console.log(countHashtags(caption9));