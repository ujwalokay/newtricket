import ProfileForm from "../ProfileForm";

export default function ProfileFormExample() {
  const mockUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    organization: "Stanford University"
  };

  return <ProfileForm user={mockUser} />;
}
