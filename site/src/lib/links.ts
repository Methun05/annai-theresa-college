export const phone = "+919787582482";
export const tel = `tel:${phone}`;
export const whatsapp = (text: string) => `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(text)}`;
const place = encodeURIComponent("Annai Theresa Community College, Raja Nagar, Kallakurichi 606202");
export const map = `https://www.google.com/maps/search/?api=1&query=${place}`;
export const mapEmbed = `https://www.google.com/maps?q=${place}&z=16&output=embed`;
