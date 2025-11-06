import PaymentPage from "../PaymentPage";

export default function PaymentPageExample() {
  return (
    <PaymentPage 
      registrationId="test-registration-id"
      onPaymentComplete={() => console.log("Payment completed")}
    />
  );
}
