import sample1Image from '../assets/sample1.png';
import sample2Image from '../assets/sample2.png';
import sample3Image from '../assets/sample3.png';
import sample4Image from '../assets/sample4.png';

const config = {
    contact: {
        phone: "9493903229",
        phoneFormatted: "+91 9493 903 229",
        phoneLink: "+919493903229",
        email: "cinereelz9@gmail.com",
        location: "Hyderabad, Telangana, India"
    },

    social: {
        instagram: "https://www.instagram.com/cine_reelz_?igsh=MWltOXJzYmtkYWZ2OQ==",
        instagramHandle: "@cine_reelz_",
        whatsappChannel: "https://whatsapp.com/channel/0029Vb7PxJfIt5rv7OB1YY0A",
        youtube: "https://youtube.com/@cinereelz",
        twitter: "https://x.com/cinereelz"
    },

    // Add verified details when the client supplies them; empty fields stay hidden.
    reviews: {
        googleUrl: '',
        ratingSource: '',
        reviewCount: null
    },

    images: {
        samples: {
            corporate: { title: "Corporate Events", alt: "Corporate event videography in Hyderabad", image: sample1Image, link: "https://www.instagram.com/reel/DVBVJMbDSnQ/?igsh=emR5c3Y5dW9zMjUz" },
            wedding: { title: "Weddings", alt: "Cinematic wedding reels and photography", image: sample2Image, link: "https://www.instagram.com/reel/DYCYaEqykA3/?igsh=ZDhka3M4N3h6YjAz" },
            political: { title: "Political Campaigns", alt: "Political campaign reels and photography", image: sample3Image, link: "https://www.instagram.com/reel/DXHF9KoEr9X/?igsh=MXBmNWsxa2MxcDZ6ZA==" },
            birthday: { title: "Birthdays", alt: "Fun and vibrant birthday party reels", image: sample4Image, link: "https://www.instagram.com/reel/DWjGCifkpZ9/?igsh=cGpobXBtdDJyM2pn" },
        }
    },

    whatsapp: {
        number: "919493903229",
        link: "https://wa.me/919493903229?text=I%20want%20to%20book%20a%20CineReelz%20reel%20shoot",
        customPackageLink: "https://wa.me/919493903229?text=I%20want%20to%20create%20a%20custom%20package%20with%20CineReelz"
    },

    website: {
        name: "CineReelz",
        domain: "www.cinereelz.in",
        url: "https://www.cinereelz.in"
    },

    business: {
        tagline: "Your Vision, our Lens, Stories Unload.",
        fastestServiceTagline: "Fast Turnaround. Cinematic Reels.",
        deliveryTime: "20 minutes",
        description: "CineReelz creates cinematic, social-ready event reels from Hyderabad for celebrations across Telangana, Andhra Pradesh, and major cities in India.",
        seoKeywords: "reels shooting Hyderabad, event reel videographer Hyderabad, wedding reels Telangana, event videography Andhra Pradesh, cinematic reels India, CineReelz",
        serviceAreas: {
            hyderabad: ['Hyderabad', 'Secunderabad', 'Gachibowli', 'Hitech City', 'Jubilee Hills', 'Banjara Hills', 'Kondapur', 'Miyapur', 'Kukatpally', 'LB Nagar'],
            telangana: ['Warangal', 'Karimnagar', 'Nizamabad', 'Khammam', 'Nalgonda', 'Mahabubnagar', 'Sangareddy', 'Siddipet'],
            andhraPradesh: ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati', 'Kakinada', 'Rajahmundry', 'Nellore', 'Kurnool']
        }
    }
};
export default config;
