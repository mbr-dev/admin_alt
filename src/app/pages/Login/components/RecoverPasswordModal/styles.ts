import tw from "tailwind-styled-components";
import { Input } from "../FirstAccessModal/styles";

export {
  Overlay,
  Dialog,
  Title,
  Hint,
  Form,
  Label,
  Input,
  Error,
  Actions,
  CancelButton,
  ConfirmButton,
} from "../FirstAccessModal/styles";

export const ChoiceList = tw.div`
w-full
flex
flex-col
gap-2
`;

export const PasswordWrap = tw.div`
w-full
relative
`;

export const PasswordInput = tw(Input)`
pr-11
`;

export const ButtonEyes = tw.button`
w-[28px]
h-[28px]
flex
items-center
justify-center
absolute
right-2
top-1/2
-translate-y-1/2
cursor-pointer
bg-transparent
border-0
p-0

[&>svg]:text-xl
[&>svg]:text-mbr-gray-80

disabled:cursor-not-allowed
disabled:opacity-60
`;
