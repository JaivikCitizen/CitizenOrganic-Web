import emailjs from '@emailjs/browser';

export interface CartItem {
  _id: string;  // Match the MongoDB document _id
  name: string;
  price: number;
  quantity: number;
}

export interface SendEmailProps {
  name: string;
  email: string;
  mobile: string;
  address: string;
  pincode: string;
  cart: CartItem[];
}

export const sendEmail = async (data: SendEmailProps) => {
  const { name, email, mobile, address, pincode, cart } = data;

  // Log the data to check the fields before sending email
  console.log("Form Data on Submit:", data);

  const emailParams = {
    name,
    email,
    mobile,
    address,
    pincode,
    cart_items: cart.length
      ? cart
          .map(
            (item) =>
              `${item.quantity}. ${item.name} — Qty: ${item.quantity} (${item.price} each)`
          )
          .join("\n")
      : "No items in cart",
    date: new Date().toLocaleString(), // to populate {{date}} in the template
  };

  try {
    const response = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
      emailParams,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string
    );
    console.log("Email sent successfully:", response);
    return true;
  } catch (error) {
    console.log("Failed to send email:", error);
    return false;
  }
};
