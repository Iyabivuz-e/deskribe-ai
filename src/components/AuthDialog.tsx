// "use client";

// import { useState } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { X } from "lucide-react";

// import { SignIn, SignUp } from "@clerk/nextjs"


// interface AuthDialogProps {
//   open?: boolean;
//   onOpenChange?: (open: boolean) => void;
//   mode?: "signin" | "signup";
// }

// const AuthDialog = ({
//   open = false,
//   onOpenChange = () => {},
//   mode = "signin",
// }: AuthDialogProps) => {
//   const [authMode, setAuthMode] = useState<"signin" | "signup">(mode);

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-md bg-background">
//         <DialogHeader className="relative">
//           <DialogTitle className="text-2xl font-bold text-center">
//             {authMode === "signin" ? "Sign In" : "Sign Up"}
//           </DialogTitle>
//           <Button
//             variant="ghost"
//             size="icon"
//             className="absolute right-0 top-0"
//             onClick={() => onOpenChange(false)}
//           >
//             <X className="h-4 w-4" />
//           </Button>
//         </DialogHeader>

//         <div className="flex flex-col space-y-4 mt-6 w-full">
//           {authMode === "signin" ? (
//             <SignIn/>
            
//           ) : (
//             <SignUp/>
//           )}

//           <div className="text-center">
//             <p className="text-sm text-muted-foreground">
//               {authMode === "signin"
//                 ? "Don't have an account?"
//                 : "Already have an account?"}
//             </p>
//             <Button
//               variant="link"
//               onClick={() =>
//                 setAuthMode(authMode === "signin" ? "signup" : "signin")
//               }
//               className="p-0 h-auto font-medium"
//             >
//               {authMode === "signin" ? "Sign up" : "Sign in"}
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AuthDialog;
