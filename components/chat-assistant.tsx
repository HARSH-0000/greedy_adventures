"use client";

import { DefaultChatTransport } from "ai";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { PackageCard } from "@/components/package-card";
import { MediaGallery } from "@/components/media-gallery";
import { adventurePackages, type AdventurePackage } from "@/lib/adventure-data";

type BookingStage = "details" | "review" | "done" | null;
type DestinationFilter = "Pattaya" | "Mount Abu";

const quickQuestions = [
  "I have never skydived before. What should I expect?",
  "Compare the Pattaya packages",
  "What is included in the Mount Abu jump?",
  "What happens if the weather is bad?"
];

const initialBookingState = {
  fullName: "",
  email: "",
  phone: "",
  date: "",
  partySize: 1
};

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(true);
  const [input, setInput] = useState("");
  const [destination, setDestination] = useState<DestinationFilter>("Pattaya");
  const [selectedPackage, setSelectedPackage] = useState<AdventurePackage | null>(null);
  const [bookingStage, setBookingStage] = useState<BookingStage>(null);
  const [booking, setBooking] = useState(initialBookingState);
  const [bookingNotice, setBookingNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" })
  });

  const visiblePackages = adventurePackages.filter(
    (item) => item.location === destination
  );

  useEffect(() => {
    const openChat = () => setIsOpen(true);
    window.addEventListener("open-greedy-chat", openChat);
    return () => window.removeEventListener("open-greedy-chat", openChat);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, bookingStage, bookingNotice]);

  // Reset booking state when booking panel is closed
  useEffect(() => {
    if (bookingStage === null) {
      setBooking(initialBookingState);
      setBookingNotice("");
    }
  }, [bookingStage]);

  function submitMessage(text: string) {
    const cleanText = text.trim();
    if (!cleanText || status === "submitted" || status === "streaming") return;
    sendMessage({ text: cleanText });
    setInput("");
  }

  function choosePackage(item: AdventurePackage) {
    setSelectedPackage(item);
    setBookingStage("details");
    setBookingNotice("");
    setBooking(initialBookingState);
  }

  function updateBooking(field: keyof typeof booking, value: string | number) {
    setBooking((current) => ({ ...current, [field]: value }));
  }

  function continueToReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingNotice("");
    setBookingStage("review");
  }

  function closeBookingPanel() {
    setBookingStage(null);
    setSelectedPackage(null);
    setBookingNotice("");
  }

  async function confirmBookingRequest() {
    if (!selectedPackage) return;
    setIsSubmitting(true);
    setBookingNotice("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          date: booking.date,
          partySize: booking.partySize,
          fullName: booking.fullName,
          email: booking.email,
          phone: booking.phone
        })
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "The booking request could not be saved.");
      }

      setBookingStage("done");
      setBookingNotice(
        "Your request has been recorded. The Greedy Adventures crew must still confirm the date and availability."
      );
      setBooking(initialBookingState);
      setSelectedPackage(null);
    } catch (submissionError) {
      setBookingNotice(
        submissionError instanceof Error
          ? submissionError.message
          : "Something went wrong. No booking request was saved."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const isBusy = status === "submitted" || status === "streaming";
  const minimumDate = new Date().toISOString().slice(0, 10);

  if (!isOpen) {
    return (
      <button
        className="chat-launcher"
        onClick={() => setIsOpen(true)}
        type="button"
        aria-label="Open the Greedy Adventures jump guide"
      >
        <span className="launcher-dot" /> Ask the crew <span aria-hidden="true">↗</span>
      </button>
    );
  }

  return (
    <aside className="chat-widget" aria-label="Greedy Adventures AI assistant">
      <div className="chat-header">
        <div className="chat-header-brand">
          <span className="chat-avatar">G</span>
          <div>
            <strong>Ask the crew</strong>
            <span><i /> Your Greedy Adventures jump guide</span>
          </div>
        </div>
        <button
          aria-label="Minimise chat"
          className="chat-close"
          onClick={() => setIsOpen(false)}
          type="button"
        >
          −
        </button>
      </div>

      <div className="chat-scroll" ref={scrollRef}>
        <div className="assistant-welcome">
          <p className="eyebrow">WELCOME TO GREEDY ADVENTURES</p>
          <h3>Curious about your first jump?</h3>
          <p>
            Ask about destinations, packages, filming options or what happens
            on the day. I use Greedy Adventures information, and the crew can
            help when a detail needs confirmation.
          </p>
        </div>

        <div className="package-explorer">
          <div className="chat-section-label">
            <span>EXPLORE PACKAGES</span><span>OFFICIAL LISTINGS</span>
          </div>
          <div className="destination-tabs" role="group" aria-label="Choose destination">
            <button
              className={destination === "Pattaya" ? "active" : ""}
              onClick={() => setDestination("Pattaya")}
              type="button"
            >
              Pattaya, Thailand
            </button>
            <button
              className={destination === "Mount Abu" ? "active" : ""}
              onClick={() => setDestination("Mount Abu")}
              type="button"
            >
              Mount Abu, India
            </button>
          </div>
          <div className="package-row">
            {visiblePackages.map((item) => (
              <PackageCard item={item} key={item.id} onBook={choosePackage} />
            ))}
          </div>
        </div>

        <MediaGallery />

        {messages.length > 0 ? (
          <div className="message-list">
            {messages.map((message) => {
              const text = message.parts
                .filter((part) => part.type === "text")
                .map((part) => (part.type === "text" ? part.text : ""))
                .join("");

              if (!text) return null;
              return (
                <div
                  className={message.role === "user" ? "chat-message user-message" : "chat-message assistant-message"}
                  key={message.id}
                >
                  <span className="message-author">
                    {message.role === "user" ? "YOU" : "JUMP GUIDE"}
                  </span>
                  <p>{text}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="quick-questions">
            <span className="chat-section-label">A GOOD PLACE TO START</span>
            {quickQuestions.map((question) => (
              <button key={question} onClick={() => submitMessage(question)} type="button">
                {question} <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        )}

        {isBusy ? (
          <div className="typing-indicator" aria-live="polite">
            <span /><span /><span /> Finding the right information
          </div>
        ) : null}

        {error ? (
          <div className="chat-error" role="alert">
            I could not reach the AI service. Check the Gemini API key in the
            deployment settings and try again.
          </div>
        ) : null}

        {bookingStage ? (
          <section className="booking-panel">
            <div className="chat-section-label">
              <span>BOOKING REQUEST</span>
              <button
                className="text-button"
                onClick={closeBookingPanel}
                type="button"
              >
                Close
              </button>
            </div>

            {selectedPackage ? (
              <div className="booking-selected">
                <span>{selectedPackage.location}</span>
                <strong>{selectedPackage.name}</strong>
                <b>{selectedPackage.displayPrice} / person</b>
              </div>
            ) : null}

            {bookingStage === "details" ? (
              <form className="booking-form" onSubmit={continueToReview}>
                <label>
                  Preferred date
                  <input
                    min={minimumDate}
                    onChange={(event) => updateBooking("date", event.target.value)}
                    required
                    type="date"
                    value={booking.date}
                  />
                </label>
                <label>
                  Number of people
                  <select
                    onChange={(event) => updateBooking("partySize", Number(event.target.value))}
                    value={booking.partySize}
                  >
                    {[1, 2, 3, 4, 5, 6].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? "person" : "people"}
                      </option>
                    ))}
                  </select>
                  <small style={{ display: "block", marginTop: "0.25rem", color: "#666" }}>
                    Weight restrictions apply per person. The crew will confirm eligibility.
                  </small>
                </label>
                <label>
                  Full name
                  <input autoComplete="name" onChange={(event) => updateBooking("fullName", event.target.value)} required value={booking.fullName} />
                </label>
                <label>
                  Email
                  <input autoComplete="email" onChange={(event) => updateBooking("email", event.target.value)} required type="email" value={booking.email} />
                </label>
                <label>
                  Phone / WhatsApp
                  <input autoComplete="tel" onChange={(event) => updateBooking("phone", event.target.value)} required value={booking.phone} />
                </label>
                <p className="booking-disclaimer">
                  This is a request only. No payment is taken and your date is
                  not reserved until the crew confirms availability.
                </p>
                <button className="button button-dark booking-submit" type="submit">
                  Review request <span aria-hidden="true">→</span>
                </button>
              </form>
            ) : null}

            {bookingStage === "review" ? (
              <div className="booking-review">
                <p>Check the details before sending your request.</p>
                <dl>
                  <div><dt>Date</dt><dd>{booking.date}</dd></div>
                  <div><dt>People</dt><dd>{booking.partySize}</dd></div>
                  <div><dt>Name</dt><dd>{booking.fullName}</dd></div>
                  <div><dt>Email</dt><dd>{booking.email}</dd></div>
                  <div><dt>Phone</dt><dd>{booking.phone}</dd></div>
                </dl>
                <p className="booking-disclaimer">
                  Nothing is saved until you press the confirmation button.
                  This sends a pending request, not a confirmed jump slot.
                </p>
                <button
                  className="button button-dark booking-submit"
                  disabled={isSubmitting}
                  onClick={confirmBookingRequest}
                  type="button"
                >
                  {isSubmitting ? "Sending request..." : "Confirm booking request"}
                </button>
                <button className="text-button back-button" onClick={() => setBookingStage("details")} type="button">
                  Edit details
                </button>
              </div>
            ) : null}

            {bookingStage === "done" ? (
              <div className="booking-success">
                <strong>Request sent for crew review.</strong>
                <p>{bookingNotice}</p>
              </div>
            ) : null}

            {bookingNotice && bookingStage !== "done" ? (
              <p className="booking-error" role="alert">{bookingNotice}</p>
            ) : null}
          </section>
        ) : null}
      </div>

      <form
        className="chat-composer"
        onSubmit={(event) => {
          event.preventDefault();
          submitMessage(input);
        }}
      >
        <input
          aria-label="Ask Greedy Adventures a question"
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about your first jump..."
          value={input}
        />
        <button disabled={!input.trim() || isBusy} type="submit">
          Send <span aria-hidden="true">↗</span>
        </button>
        <small>Answers are based on Greedy Adventures information.</small>
      </form>
    </aside>
  );
}
