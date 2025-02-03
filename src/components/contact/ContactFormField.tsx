import { useTranslation } from "react-i18next";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormFieldProps {
  control: any;
  name: string;
  isTextArea?: boolean;
}

export const ContactFormField = ({ control, name, isTextArea = false }: ContactFormFieldProps) => {
  const { t } = useTranslation();
  
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{t(`contact.form.${name}`)}</FormLabel>
          <FormControl>
            {isTextArea ? (
              <Textarea 
                placeholder={t(`contact.form.${name}`)}
                className="min-h-[120px]"
                {...field} 
              />
            ) : (
              <Input placeholder={t(`contact.form.${name}`)} {...field} />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};