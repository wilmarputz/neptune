import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { ContactFormField } from "./contact/ContactFormField";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(9, "Phone number must be at least 9 digits"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const ContactForm = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      console.log("Sending email with values:", values);
      
      const templateParams = {
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        message: values.message,
        to_name: "Real Estate Team",
      };

      const response = await emailjs.send(
        'service_d0dq0pc',
        'template_i9erhx9',
        templateParams,
        'YklSQiXcbzZTAfNi6n'
      );

      console.log("Email sent successfully:", response);
      
      toast({
        title: t('contact.form.success'),
        description: t('contact.form.successDetail'),
      });
      
      form.reset();
    } catch (error) {
      console.error("Error sending email:", error);
      
      toast({
        variant: "destructive",
        title: t('contact.form.error'),
        description: t('contact.form.errorDetail'),
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-16 p-8 bg-estate-100 rounded-lg">
      <h2 className="text-2xl font-display text-primary mb-6">{t('contact.title')}</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <ContactFormField control={form.control} name="name" />
          <ContactFormField control={form.control} name="email" />
          <ContactFormField control={form.control} name="phone" />
          <ContactFormField control={form.control} name="message" isTextArea />
          
          <Button type="submit" className="w-full bg-[#517fbc] text-white hover:bg-[#2e4369]">
            {t('contact.form.send')}
          </Button>
        </form>
      </Form>
    </div>
  );
};