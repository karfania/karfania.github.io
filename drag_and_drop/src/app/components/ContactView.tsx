import { motion } from "motion/react";
import { BlockData } from "./FloatingBlock";
import { useState } from "react";

interface ContactViewProps {
  contacts: BlockData[];
}

export function ContactView({ contacts }: ContactViewProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="border-2 border-foreground p-2 mb-6 bg-foreground text-background">
          <h1 className="text-sm">CONTACT.HTM</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact form */}
          <div className="border-2 border-foreground">
            <div className="border-b-2 border-foreground p-2 bg-secondary">
              <h3 className="text-xs">SEND_MESSAGE.PHP</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="text-xs block mb-1">NAME:</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border-2 border-foreground px-2 py-1 text-xs bg-background focus:outline-none focus:bg-secondary"
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className="text-xs block mb-1">EMAIL:</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border-2 border-foreground px-2 py-1 text-xs bg-background focus:outline-none focus:bg-secondary"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="text-xs block mb-1">MESSAGE:</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full border-2 border-foreground px-2 py-1 text-xs bg-background focus:outline-none focus:bg-secondary resize-none"
                  placeholder="Type your message here..."
                />
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-2 border-foreground p-2 bg-foreground text-background text-xs"
                >
                  ✓ MESSAGE SENT SUCCESSFULLY
                </motion.div>
              )}

              <motion.button
                type="submit"
                whileHover={{ x: 2, y: 2 }}
                whileTap={{ x: 0, y: 0 }}
                className="border-2 border-foreground px-4 py-2 text-xs hover:bg-foreground hover:text-background w-full"
              >
                [SUBMIT_FORM]
              </motion.button>
            </form>
          </div>

          {/* Contact methods */}
          <div className="space-y-4">
            <div className="border-2 border-foreground">
              <div className="border-b-2 border-foreground p-2 bg-secondary">
                <h3 className="text-xs">DIRECT_CONTACT.TXT</h3>
              </div>
              <div className="p-4 space-y-3">
                {contacts.map((contact, index) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-2 border-foreground p-3 hover:bg-secondary cursor-pointer"
                  >
                    <div className="flex justify-between items-center">
                      <div className="text-xs">
                        <div className="mb-1">{contact.title}:</div>
                        <div className="text-muted-foreground text-[10px]">
                          {contact.subtitle}
                        </div>
                      </div>
                      <span>→</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="border-2 border-foreground p-4 text-xs">
              <div className="mb-2">⏰ RESPONSE_TIME:</div>
              <div className="border-2 border-foreground h-4 bg-background mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "90%" }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-foreground"
                />
              </div>
              <div className="text-[10px] text-muted-foreground">
                Average response: &lt; 24 hours
              </div>
            </div>

            <div className="border-2 border-foreground p-4 text-xs">
              <div className="mb-2">
                <span className="blink text-red-600">●</span> STATUS: AVAILABLE
              </div>
              <div className="text-[10px] text-muted-foreground space-y-1">
                <div>• Open for freelance work</div>
                <div>• Available for consulting</div>
                <div>• Considering full-time offers</div>
              </div>
            </div>

            <div className="border-2 border-foreground p-4 text-xs">
              <div className="mb-2">🕐 LOCAL_TIME:</div>
              <div className="text-xl">
                {new Date().toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })}
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">UTC +0:00</div>
            </div>
          </div>
        </div>

        <div className="mt-6 border-2 border-foreground p-4 text-xs text-center">
          <div className="mb-2">💾 PREFER EMAIL?</div>
          <div className="text-muted-foreground">
            Send directly to:{" "}
            <span className="underline cursor-pointer">hello@example.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
