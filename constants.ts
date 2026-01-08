import { Testimonial, ServiceItem } from './types';

export const COMPANY_INFO = {
  name: "Pet n' Vet Support Services",
  founder: "Josh Millerd, RVT",
  address: "2358 University Ave. #1011, San Diego, CA 92104",
  phone: "619-208-4637",
  fax: "619-599-8064",
  email: "info@petnvetss.com"
};

export const SERVICES: ServiceItem[] = [
  {
    title: "In-Home Medical Care",
    description: "Mobile diagnostics, blood pressure monitoring, glucose testing, insulin administration, and subcutaneous fluids.",
    icon: "Stethoscope"
  },
  {
    title: "Special Needs & Hospice",
    description: "Compassionate end-of-life care, pain management, and support for geriatric pets with complex conditions.",
    icon: "HeartHandshake"
  },
  {
    title: "Professional Pet Sitting",
    description: "Peace of mind while you travel. Includes walks, meals, medications, and overnight companionship.",
    icon: "Home"
  },
  {
    title: "Vet Tech Relief Staffing",
    description: "Contracted registered veterinary technician relief staffing for local animal hospitals in San Diego.",
    icon: "Hospital"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Josh exhibited a high level of diagnostic skill... He returned Teddy to me in a higher level of health and eventual vitality. I believed that I could escape the high cost of dental cleaning in a veterinarian's office and avoid subjecting my older dog to a general anesthetic.",
    author: "Linda Gingery",
    title: "RN, (Ret)"
  },
  {
    id: 2,
    text: "Josh was highly professional, very knowledgeable, kind and compassionate. His services have been a blessing in our life. Without his service I do not believe we could have made an accurate diagnosis regarding hypertension.",
    author: "Christine Mandrake",
  },
  {
    id: 3,
    text: "We left feeling very secure knowing Josh was well equipped to take care of our pets and handle most any possible situation which could occur in our absence. Upon return, our pets were happy, as were we.",
    author: "Carlos and Mason",
  },
  {
    id: 4,
    text: "Josh came to our house to administer the treatment. His gentle and confident touch immediately soothed our sweet girl and the treatment was accomplished with peace and ease.",
    author: "Christine Mandrake",
  },
  {
    id: 5,
    text: "Josh's compassion for animals is evident in everything he does for them. Even Kai (17 year old cat) has learned to accept him and appreciate his tender loving care. Josh is extremely knowledgeable.",
    author: "Betty Kuehl",
    title: "Scripps Ranch"
  },
  {
    id: 6,
    text: "OMG! Josh had the magic touch. After some ruckus from Bitzy (rescue), Josh sat down on the floor and within about 10 minutes he had Bitzy calm and taking treats right out of his hand.",
    author: "Linda Mendoza",
  },
  {
    id: 7,
    text: "Josh is outstanding with credentials that are much greater than any other pet sitter in our area plus he is very caring and loving. We felt very comfortable knowing that they were getting expert care.",
    author: "Bob and Marsha Linehan",
    title: "Owner of 4 Cocker Spaniels"
  },
  {
    id: 8,
    text: "Your expertise kept the most beloved soul in my life with me, enabling us to be together as long as we could. You were my rock, and a dear friend.",
    author: "Taunya and Oliver",
  }
];

export const BIO_TEXT = `Josh Millerd is the proud owner and director of Pet n' Vet; a unique pet care service for San Diego. His primary focus is bringing you loving, skilled and compassionate animal care to your home while also providing in-hospital quality services in conjunction with the area's finest veterinary hospitals.

Josh is a California State Registered Veterinary Technician and President and Founder of Pet n' Vet Support Services, with over eighteen years' experience providing pet and vet-related services for in-home medical care. Josh specializes in many medically complex procedures including mobile diagnostics, medical testing, and hospice care.

Josh is a San Diego native. He has studied extensively in the veterinary field and takes active part in many continuing educational seminars. Out-of-office hours for Josh are filled with his animals, Ratchet and Nigel, and hobbies including snowboarding, cooking, and off-roading.`;
