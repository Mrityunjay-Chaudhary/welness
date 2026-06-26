// Minimal i18n helper: localStorage-driven language, simple key map.
const translations = {
  en: {
    billing: 'Billing',
    logout: 'Logout',
    invoice: 'Invoice',
  scheduleAppointment: 'Schedule Appointment',
  chooseHospital: 'Choose Hospital',
  chooseDoctor: 'Choose Doctor',
  appointmentType: 'Appointment Type',
  addAppointment: 'Add Appointment',
  myAppointments: 'My Appointments',
  noAppointments: 'No appointments scheduled yet.',
  quickPick: 'Quick pick a slot',
  incomingRequests: 'Incoming Appointment Requests',
  noRequests: 'No appointment requests yet.',
  accept: 'Accept',
  reject: 'Reject',
  already: 'Already',
  selectHospitalPlaceholder: 'Select hospital',
  selectDoctorPlaceholder: 'Select doctor',
  selectTypePlaceholder: 'Select type',
  self: 'Self',
  patientLabel: 'Patient',
  hospitalLabel: 'Hospital',
  statusLabel: 'Status',
  emergencyTitle: 'Emergency Bed Availability',
  hospitalsNear: 'Hospitals Near You',
  selectHospitalHint: 'Select a hospital',
  bookBedNow: 'Book Bed Now',
  bookingLimit: 'Booking limit reached',
  notAvailable: 'Not Available',
  yourBookings: 'Your Emergency Bookings',
    thankYou: 'Thank you.',
    billTo: 'Bill To',
    paymentMethod: 'Payment Method',
  },
  hi: {
    billing: 'बिलिंग',
    logout: 'लॉग आउट',
    invoice: 'इनवॉइस',
  scheduleAppointment: 'नियुक्ति शेड्यूल करें',
  chooseHospital: 'अस्पताल चुनें',
  chooseDoctor: 'डॉक्टर चुनें',
  appointmentType: 'अपॉइंटमेंट प्रकार',
  addAppointment: 'अपॉइंटमेंट जोड़ें',
  myAppointments: 'मेरी नियुक्तियाँ',
  noAppointments: 'कोई अपॉइंटमेंट शेड्यूल नहीं है।',
  quickPick: 'स्लॉट चुनें',
  incomingRequests: 'आगामी अपॉइंटमेंट रिक्वेस्ट',
  noRequests: 'कोई अपॉइंटमेंट रिक्वेस्ट नहीं है।',
  accept: 'स्वीकृत करें',
  reject: 'अस्वीकार',
  already: 'पहले से',
  selectHospitalPlaceholder: 'अस्पताल चुनें',
  selectDoctorPlaceholder: 'डॉक्टर चुनें',
  selectTypePlaceholder: 'प्रकार चुनें',
  self: 'स्वयं',
  patientLabel: 'रुग्ण',
  hospitalLabel: 'अस्पताल',
  statusLabel: 'स्थिति',
  emergencyTitle: 'इमरजेंसी बे उपलब्धता',
  hospitalsNear: 'आपके नज़दीकी अस्पताल',
  selectHospitalHint: 'अस्पताल चुनें',
  bookBedNow: 'अभी बिस्तर बुक करें',
  bookingLimit: 'बुकिंग सीमा पार',
  notAvailable: 'उपलब्ध नहीं',
  yourBookings: 'आपकी इमरजेंसी बुकिंग्स',
    thankYou: 'धन्यवाद।',
    billTo: 'बिल किसे',
    paymentMethod: 'भुगतान का तरीका',
  },
};

export function getLang() {
  try {
    return localStorage.getItem('wellnest:lang') || 'en';
  } catch {
    return 'en';
  }
}

export default function t(key, lang) {
  const l = lang || getLang();
  return (translations[l] && translations[l][key]) || translations.en[key] || key;
}
