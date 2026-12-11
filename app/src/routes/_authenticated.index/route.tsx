import { Button } from "@shadcn-ui/components/ui/button";

export const IndexRoute = () => {
  return (
    <>
      <h1>Index Route</h1>
      <Button onClick={() => console.log("Hello World")}>Click Me</Button>
    </>
  );
};
