import { useAuth } from "@appwrite.io/react";
import { Avatar, AvatarFallback } from "@shadcn-ui/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@shadcn-ui/components/ui/dropdown-menu";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const AvatarMenu = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        nativeButton={false}
        render={
          <Avatar className="size-9">
            <AvatarFallback className="bg-secondary text-xs font-semibold">
              {user?.name
                .split(" ")
                .map((item) => item[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        }
      />
      <DropdownMenuContent className="w-40" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="hover:cursor-pointer"
          onClick={() =>
            signOut.signOut({
              onSuccess: () => {
                navigate("/");
              },
              onError: (error) => {
                toast("Something went wrong logging you out!");
                console.error("Logout Error", error);
              },
            })
          }
        >
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
