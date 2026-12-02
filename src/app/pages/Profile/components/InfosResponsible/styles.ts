import tw from "tailwind-styled-components";

export {
  Container,
  Card,
  Title,
  Grid,
  Field,
  Input,
  PasswordWrap,
  PasswordInput,
  ButtonEyes,
  Footer,
  Button,
  PermissionList,
  PermissionIcon,
} from "../InfosSecretary/styles";

export const PermissionItem = tw.li`
w-full
flex
items-center
gap-3
min-w-0

[&>p]:min-w-0
[&>p]:flex-1
[&>p]:whitespace-normal
[&>p]:line-clamp-2
[&>p]:text-sm
[&>p]:font-semibold
[&>p]:leading-snug
[&>p]:text-mbr-gray-80

md:[&>p]:text-base
`;
