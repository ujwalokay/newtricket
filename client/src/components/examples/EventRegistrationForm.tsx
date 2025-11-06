import EventRegistrationForm from "../EventRegistrationForm";

export default function EventRegistrationFormExample() {
  return (
    <EventRegistrationForm 
      onSubmit={(data) => console.log("Form submitted:", data)}
    />
  );
}
