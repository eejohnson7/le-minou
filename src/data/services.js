export const SIXTY_MINUTE_UPGRADE = 10;

const BASE_RATES = { cat: 16, dog: 18, puppy: 20 };

const carePrice = (category, durationMinutes) =>
  `$${BASE_RATES[category] + (durationMinutes === 60 ? SIXTY_MINUTE_UPGRADE : 0)}`;

const careOption = (label, petType, displayLabel, durationMinutes) => ({
  label,
  petType,
  displayLabel,
  durationMinutes,
  price: carePrice(petType, durationMinutes)
});

const SERVICES = [
  careOption("30-MINUTE VISIT", "cat", "30-min cat drop-in", 30),
  careOption("60-MINUTE VISIT", "cat", "60-min cat drop-in", 60),
  careOption("DOG WALK", "dog", "30-min dog walk or drop-in", 30),
  careOption("60-MINUTE DOG WALK", "dog", "60-min dog walk or drop-in", 60)
];

export const PUPPY_PRICES = [30, 60].map((durationMinutes) => ({
  label: `${durationMinutes}-MINUTE PUPPY CARE`,
  durationMinutes,
  price: carePrice("puppy", durationMinutes)
}));

export const formatServicePrice = (service) =>
  `${service.price}/${service.durationMinutes} min`;

export const servicesForPetType = (petType) =>
  SERVICES.filter(service => petType === "both" || service.petType === petType);

const serviceByLabel = (label) => SERVICES.find((service) => service.label === label);

export const ADDITIONAL_RATES = [
  { label: "60-minute upgrade", price: `+$${SIXTY_MINUTE_UPGRADE}/visit` },
  { label: "Additional dog", price: "+$10/visit" },
  { label: "Additional cat", price: "+$5/visit" },
  { label: "Holidays", price: "+$5/visit" }
];

export const ADDITIONAL_PET_NOTE = "Additional pets share the same visit.";

export const SERVICE_DETAILS = [
  {
    number: "01",
    title: "Cat drop-ins",
    summary: "Food, fresh litter, and company for your cat.",
    description:
      "Feeding, fresh litter, and company for your cat, plus small tasks around the home.",
    prices: [
      { label: "30-minute visit", service: serviceByLabel("30-MINUTE VISIT") },
      { label: "60-minute visit", service: serviceByLabel("60-MINUTE VISIT") }
    ]
  },
  {
    number: "02",
    title: "Dog walks & drop-ins",
    summary: "Walks, potty breaks, and company to fit your dog’s routine.",
    description:
      "A walk at your dog’s pace or a drop-in for food, water, potty time, and company. You’ll get an update afterward.",
    prices: [
      { label: "30-minute walk", service: serviceByLabel("DOG WALK") },
      { label: "60-minute walk", service: serviceByLabel("60-MINUTE DOG WALK") }
    ]
  },
  {
    number: "03",
    title: "Puppy walks & drop-ins",
    summary: "Gentle walks, potty breaks, feeding, and play for your puppy.",
    description:
      "Care around your puppy’s routine, with time for potty breaks, gentle walks, feeding, and play.",
    prices: PUPPY_PRICES.map((service) => ({
      label: `${service.durationMinutes}-minute care`,
      service
    }))
  }
];

export const HOMEPAGE_SERVICES = SERVICE_DETAILS.map(({ number, title, summary, prices }) => ({
  number,
  title,
  description: summary,
  prices: prices.map(({ label, service }) => ({ label, value: formatServicePrice(service) }))
}));
