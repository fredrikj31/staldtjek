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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@shadcn-ui/components/ui/dialog";
import { Download, Share } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

export const AvatarMenu = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { method: installMethod, install } = useInstallPrompt();
  const [showIosInstallHelp, setShowIosInstallHelp] = useState(false);

  return (
    <>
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
          {installMethod && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="hover:cursor-pointer"
                onClick={() =>
                  installMethod === "prompt" ? void install() : setShowIosInstallHelp(true)
                }
              >
                <Download aria-hidden="true" />
                Installér app
              </DropdownMenuItem>
            </>
          )}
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
      <Dialog onOpenChange={setShowIosInstallHelp} open={showIosInstallHelp}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Installér Staldtjek</DialogTitle>
            <DialogDescription>
              Føj Staldtjek til hjemmeskærmen, så den åbner som en app.
            </DialogDescription>
          </DialogHeader>
          <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm">
            <li>
              Åbn siden i Safari, og tryk på Del{" "}
              <Share aria-label="Del-ikonet" className="inline size-4 align-text-bottom" />.
            </li>
            <li>
              Vælg <strong>Føj til hjemmeskærm</strong>.
            </li>
            <li>
              Tryk på <strong>Tilføj</strong>.
            </li>
          </ol>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  );
};
