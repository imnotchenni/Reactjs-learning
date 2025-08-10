export default function Tabs({
  button,
  children,
  buttonContainer: ButtonContainer = "div",
}) {
  const Container = ButtonContainer; // Gán ra biến để JSX hiểu

  return (
    <>
      <Container>{button}</Container>
      {children}
    </>
  );
}
