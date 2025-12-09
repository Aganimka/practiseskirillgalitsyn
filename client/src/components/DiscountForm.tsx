import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface DiscountFormData {
  name: string;
  phone: string;
  email: string;
}

export const DiscountForm = () => {
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<DiscountFormData>();

  const onSubmit = async (data: DiscountFormData) => {
    try {
      const response = await fetch('/api/discount', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        toast({
          title: "Success!",
          description: "Your 5% discount code has been sent to your email!",
        });
        reset();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="w-full flex flex-col items-center gap-6 pt-8 pb-8 px-8 rounded-xl bg-[linear-gradient(220deg,rgba(11,113,11,1)_0%,rgba(51,153,51,1)_100%)]">
      <h2 className="self-stretch [font-family:'Montserrat',Helvetica] font-bold text-txtwhite text-[64px] text-center tracking-[0] leading-[70.4px]">
        5% off on the first order
      </h2>

      <div className="flex flex-col lg:flex-row items-center gap-8 w-full max-w-[1312px]">
        <img
          className="w-full lg:w-[748px] h-auto lg:h-[360px] object-cover"
          alt="Fresh vegetables and plants"
          src="/figmaAssets/image.png"
        />

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full lg:w-[516px] items-start gap-8">
          <div className="flex flex-col items-start gap-4 w-full">
            <div className="w-full">
              <Input
                {...register("name", { required: "Name is required" })}
                placeholder="Name"
                className="w-full h-auto px-8 py-4 rounded-md border border-solid border-white bg-transparent text-txtwhite placeholder:text-txtwhite [font-family:'Montserrat',Helvetica] font-medium text-xl leading-[26px]"
              />
              {errors.name && <span className="text-red-200 text-sm mt-1">{errors.name.message}</span>}
            </div>
            
            <div className="w-full">
              <Input
                {...register("phone", { 
                  required: "Phone number is required",
                  pattern: { value: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, message: "Invalid phone number" }
                })}
                placeholder="Phone number"
                className="w-full h-auto px-8 py-4 rounded-md border border-solid border-white bg-transparent text-txtwhite placeholder:text-txtwhite [font-family:'Montserrat',Helvetica] font-medium text-xl leading-[26px]"
              />
              {errors.phone && <span className="text-red-200 text-sm mt-1">{errors.phone.message}</span>}
            </div>
            
            <div className="w-full">
              <Input
                {...register("email", { 
                  required: "Email is required",
                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
                })}
                placeholder="Email"
                type="email"
                className="w-full h-auto px-8 py-4 rounded-md border border-solid border-white bg-transparent text-txtwhite placeholder:text-txtwhite [font-family:'Montserrat',Helvetica] font-medium text-xl leading-[26px]"
              />
              {errors.email && <span className="text-red-200 text-sm mt-1">{errors.email.message}</span>}
            </div>
          </div>

          <Button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-auto justify-center gap-2.5 px-8 py-4 bg-white rounded-md [font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-xl text-center tracking-[0] leading-[26px] hover:bg-white/90"
          >
            {isSubmitting ? "Sending..." : "Get a discount"}
          </Button>
        </form>
      </div>
    </section>
  );
};
