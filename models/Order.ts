import mongoose from "mongoose";

// Clear the cached model to ensure we use the new schema
if (mongoose.models.Order) {
  delete mongoose.models.Order;
}

const orderSchema = new mongoose.Schema({
  orderNumber: { 
    type: String, 
    required: true, 
    unique: true
  },
  userId: { 
    type: String, // String type for user ID
    required: false
  },
  customerInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true }
  },
  items: [{
    productId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
    subtotal: { type: Number, required: true }
  }],
  shippingAddress: {
    fullName: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true },
    landmark: { type: String, default: '' }
  },
  orderSummary: {
    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true }
  },
  status: { 
    type: String, 
    default: 'pending'
  },
  paymentMethod: { 
    type: String, 
    default: 'cod'
  },
  paymentStatus: { 
    type: String, 
    default: 'pending'
  },
  orderDate: { 
    type: Date, 
    default: Date.now 
  },
  expectedDelivery: { 
    type: Date,
    default: function() {
      const date = new Date();
      date.setDate(date.getDate() + 3);
      return date;
    }
  },
  deliveredAt: { type: Date },
  notes: { type: String, default: '' }
}, { 
  timestamps: true
});

// Generate order number before saving
orderSchema.pre('save', function(next) {
  if (!this.orderNumber) {
    this.orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
  }
  next();
});

const Order = mongoose.model("Order", orderSchema);

export default Order;