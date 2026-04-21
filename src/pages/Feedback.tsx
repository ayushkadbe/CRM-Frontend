import { useRef } from "react";
import { toast } from "@/hooks/use-toast";
import StaticInfoPage from "@/components/StaticInfoPage";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwuVPXInJy-wbbTk_-yYWXLafNDIwe9_w59q6J1zrlAmQw9aM9JYKw6K9VG-i32s21-Dw/exec";

const Feedback = () => {
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    // FIRE & FORGET
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    // INSTANT SUCCESS (no waiting)
    toast({
      title: "🎉 Feedback submitted!",
      description: "Thank you for helping us improve Azumary.",
    });

    formRef.current.reset();
  };

  return (
    <StaticInfoPage
      title="Feedback Form"
      description="Submit your feedback, feature requests, or bug reports, and we will fix it as soon as possible."
      sections={[]}
      customLayout={
        <div className="mt-10 flex justify-center">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full max-w-xl bg-muted p-8 rounded-2xl shadow-md space-y-6"
          >
            <h3 className="text-xl font-semibold">Contact Form</h3>

            <div>
              <label className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                name="Name"
                required
                placeholder="Enter Name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Id
              </label>
              <input
                type="email"
                name="Email"
                required
                placeholder="Enter email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-muted-foreground mt-2">
                We'll never share your email with anyone else.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                rows={3}
                name="Message"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      }
    />
  );
};

export default Feedback;
