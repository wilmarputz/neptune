import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      console.log("Sending email with values:", formData);
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        message: formData.message,
        to_name: "Real Estate Team",
      };

      const response = await emailjs.send(
        'service_d0dq0pc', // Replace with your Service ID
        'template_i9erhx9', // Replace with your Template ID
        templateParams,
        'klSQiXcbzZTAfNi6n' // Replace with your Public Key
      );

      console.log("Email sent successfully:", response);
      
      if (response.status === 200) {
        toast({ title: t('contact.success'), description: t('contact.successDetail') });
      }
      
      setFormData({
        name: '',
        phone: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error("Error sending email:", error);
      
      toast({
        variant: "destructive",
        title: t('contact.error'),
        description: t('contact.errorDetail'),
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-display text-center mb-16 text-primary">{t('contact.title')}</h1>
          
          <div className="mb-16">
            <h2 className="text-3xl font-display mb-8 text-secondary">{t('contact.subtitle')}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <input
                type="text"
                name="name"
                placeholder={t('contact.form.name')}
                value={formData.name}
                onChange={handleChange}
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                placeholder={t('contact.form.phone')}
                value={formData.phone}
                onChange={handleChange}
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder={t('contact.form.email')}
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder={t('contact.form.message')}
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
                required
              />
            </div>
            <div className="flex items-center gap-2 mt-8">
              <input type="checkbox" id="privacy" className="rounded border-estate-200" required />
              <label htmlFor="privacy" className="text-sm text-estate-600">
                {t('contact.form.privacy')}
              </label>
            </div>
            <button
              type="submit"
              className="px-8 py-2 rounded bg-[#517fbc] text-white hover:bg-[#2e4369] transition-colors duration-300"
            >
              {t('contact.form.send')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;