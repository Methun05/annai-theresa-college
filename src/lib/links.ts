export const phone = "+919787582482";
export const tel = `tel:${phone}`;
export const whatsapp = (text: string) => `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(text)}`;
export const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Annai Theresa Community College, Raja Nagar, Kallakurichi 606202")}`;
