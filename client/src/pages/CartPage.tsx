import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateQuantity, removeFromCart, clearCart } from "@/store/cartSlice";
import { useToast } from "@/hooks/use-toast";

interface OrderFormData {
  name: string;
  phone: string;
  email: string;
}

export const CartPage = () => {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const cartItems = useAppSelector((state) => state.cart.items);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormData>();

  const total = cartItems.reduce((sum, item) => {
    const price = item.discountPrice || item.price;
    return sum + price * item.quantity;
  }, 0);

  const onSubmit = async (data: OrderFormData) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          customer: data,
        }),
      });
      
      if (response.ok) {
        setOrderPlaced(true);
        dispatch(clearCart());
        toast({
          title: "Order Placed!",
          description: "Your order has been successfully placed. We'll contact you soon!",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (orderPlaced) {
    return (
      <div className="bg-white w-full min-w-[1440px] flex flex-col">
        <Header />
        <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full text-center">
          <div className="py-20">
            <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-green text-[48px] mb-8">
              Order Placed Successfully!
            </h1>
            <p className="text-txtgrey text-xl mb-8">
              Thank you for your order. We'll contact you soon with delivery details.
            </p>
            <Link to="/">
              <Button className="bg-green hover:bg-green/90 px-8 py-4 h-auto text-xl">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="bg-white w-full min-w-[1440px] flex flex-col">
        <Header />
        <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
          <Breadcrumb items={[{ label: "Cart" }]} />
          <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] mb-10">
            Shopping Cart
          </h1>
          <div className="py-20 text-center">
            <p className="text-txtgrey text-2xl mb-8">Your cart is empty</p>
            <Link to="/products">
              <Button className="bg-green hover:bg-green/90 px-8 py-4 h-auto text-xl">
                Start Shopping
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white w-full min-w-[1440px] flex flex-col">
      <Header />
      
      <main className="flex-1 py-10 px-10 max-w-[1440px] mx-auto w-full">
        <Breadcrumb items={[{ label: "Cart" }]} />
        
        <h1 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-[64px] tracking-[0] leading-[70.4px] mb-10">
          Shopping Cart
        </h1>

        <div className="flex gap-16">
          <div className="flex-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-6 py-6 border-b border-[#dddddd]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <Link to={`/products/${item.id}`}>
                    <h3 className="[font-family:'Montserrat',Helvetica] font-medium text-txtblack text-xl hover:text-green transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                        className="h-8 w-8"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-10 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                        className="h-8 w-8"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="[font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-2xl">
                    ${(item.discountPrice || item.price) * item.quantity}
                  </span>
                  {item.discountPrice && (
                    <div className="text-txtgrey line-through text-sm">
                      ${item.price * item.quantity}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="w-[400px]">
            <div className="bg-light-grey rounded-xl p-8">
              <h2 className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-2xl mb-6">
                Order Details
              </h2>
              
              <div className="flex justify-between items-center mb-8">
                <span className="text-txtgrey text-xl">Total:</span>
                <span className="[font-family:'Montserrat',Helvetica] font-bold text-txtblack text-3xl">
                  ${total}
                </span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div>
                  <Input
                    {...register("name", { required: "Name is required" })}
                    placeholder="Your name"
                    className="w-full"
                  />
                  {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                </div>
                
                <div>
                  <Input
                    {...register("phone", { required: "Phone is required" })}
                    placeholder="Phone number"
                    className="w-full"
                  />
                  {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
                </div>
                
                <div>
                  <Input
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" }
                    })}
                    placeholder="Email"
                    type="email"
                    className="w-full"
                  />
                  {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green hover:bg-green/90 py-4 h-auto text-xl font-semibold mt-4"
                >
                  {isSubmitting ? "Placing Order..." : "Place Order"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
