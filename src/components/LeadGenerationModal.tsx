import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Phone, Mail, Car } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { validateLeadSubmission, CONTACT_LIMITS } from "@/lib/formValidation";

interface LeadGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  valuationId?: string | null;
}

const LeadGenerationModal: React.FC<LeadGenerationModalProps> = ({ isOpen, onClose, valuationId }) => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contactMethod, setContactMethod] = useState<"phone" | "email">("phone");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateLeadSubmission({ contactMethod, name, phone, email });
    if (!validation.ok || !validation.data) {
      toast({
        variant: "destructive",
        title: validation.errorTitle || "Invalid input",
        description: validation.errorDescription || "Please check your details.",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('lead_submissions')
        .insert({
          valuation_id: valuationId || null,
          name: validation.data.name,
          phone: validation.data.phone,
          email: validation.data.email,
          contact_method: contactMethod,
          status: 'new'
        });

      if (error) {
        console.error("Error saving lead:", error);
        toast({
          variant: "destructive",
          title: "Submission failed",
          description: "There was an error submitting your information. Please try again."
        });
        setIsSubmitting(false);
        return;
      }

      toast({
        title: "Thank you!",
        description: "We'll connect you with verified dealers shortly."
      });
      
      // Reset form
      setName("");
      setPhone("");
      setEmail("");
      onClose();
    } catch (error) {
      console.error("Error saving lead to database:", error);
      toast({
        variant: "destructive",
        title: "Submission failed",
        description: "There was an error submitting your information. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(value);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md max-w-[95vw] p-0 overflow-hidden rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/15 text-white p-1.5 hover:bg-white/25 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header Section */}
        <div className="bg-[#0B1220] px-6 py-6 text-[#F8FAFC] border-b border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 bg-[#0847F5]/20 border border-[#0847F5]/40 text-[#FF9700] rounded-xl">
              <Car className="h-5 w-5" />
            </div>
            <DialogTitle className="font-heading text-xl font-bold leading-tight text-white">
              Dealers Are Actively Looking for Your Car
            </DialogTitle>
          </div>
          <p className="text-sm text-[#94A3B8]">
            Get real price offers from verified dealers in your area — free and with no obligation.
          </p>
        </div>

        {/* Form Section */}
        <div className="px-6 py-5">
          <div className="mb-4">
            <h3 className="font-semibold text-lg text-foreground">Get Your Best Offer Now</h3>
            <p className="text-sm text-muted-foreground">
              Enter your contact details to receive personalized offers instantly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field (Optional) */}
            <div className="space-y-2">
              <Label htmlFor="lead-name" className="text-sm font-medium">
                Name <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="lead-name"
                type="text"
                placeholder="Your name"
                maxLength={CONTACT_LIMITS.NAME_MAX}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11"
              />
            </div>

            {/* Contact Method Tabs */}
            <Tabs value={contactMethod} onValueChange={(v) => setContactMethod(v as "phone" | "email")}>
              <TabsList className="grid w-full grid-cols-2 mb-3">
                <TabsTrigger value="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Phone
                </TabsTrigger>
                <TabsTrigger value="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </TabsTrigger>
              </TabsList>

              <TabsContent value="phone" className="mt-0">
                <div className="space-y-2">
                  <Label htmlFor="lead-phone" className="text-sm font-medium">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">+91</span>
                    <Input
                      id="lead-phone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="9876543210"
                      value={phone}
                      onChange={handlePhoneChange}
                      className="h-11 pl-12"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="email" className="mt-0">
                <div className="space-y-2">
                  <Label htmlFor="lead-email" className="text-sm font-medium">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="lead-email"
                    type="email"
                    placeholder="your@email.com"
                    maxLength={CONTACT_LIMITS.EMAIL_MAX}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
              </TabsContent>
            </Tabs>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 rounded-full text-base font-heading font-semibold bg-[#FF9700] hover:bg-[#FFA624] text-[#0B1220] shadow-[0_10px_26px_-10px_rgba(255,151,0,0.55)]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Get Offers"}
            </Button>

            {/* Privacy Text */}
            <p className="text-xs text-center text-muted-foreground">
              We respect your privacy. No spam.
            </p>

            {/* Skip Option */}
            <button
              type="button"
              onClick={handleSkip}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Skip, just browsing
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LeadGenerationModal;
