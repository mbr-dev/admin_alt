import tw from "tailwind-styled-components";

export const Container = tw.div`
w-full
flex
justify-center
py-6

md:py-10
`;

export const FormCard = tw.div`
w-full
md:w-[85%]
px-4
py-8
flex
flex-col
gap-4
bg-white
rounded-2xl
border-2
border-[#ec5691]/40
z-30

md:px-6
md:py-10
md:gap-6
`;

export const Header = tw.div`
w-full
flex
items-center
justify-between
`;

export const FormTitle = tw.h1`
text-[#f21a6f]
text-xl
font-bold

md:text-2xl
`;

export const Intro = tw.div`
w-full
flex
flex-col
gap-3
text-sm
leading-relaxed
text-mbr-gray-80

md:text-base
`;

export const IntroParagraph = tw.p`
m-0
`;

export const Sections = tw.div`
w-full
flex
flex-col
gap-4

md:gap-6
`;

export const Section = tw.div`
w-full
flex
flex-col
gap-3
`;

export const SectionTitle = tw.h2`
text-[#f21a6f]
text-lg
font-semibold

md:text-xl
`;

export const FieldHint = tw.p`
text-mbr-gray-50
text-xs
font-normal
m-0

md:text-sm
`;

export const QuestionList = tw.div`
w-full
flex
flex-col
gap-3
`;

export const QuestionCard = tw.div`
w-full
flex
flex-col
gap-2
`;

export const QuestionLabel = tw.label`
w-full
text-sm
font-medium
text-black

md:text-base
`;

export const RequiredMark = tw.span`
text-[#f21a6f]
ml-1
`;

export const OptionsFieldset = tw.fieldset`
w-full
flex
flex-col
gap-2
border-0
p-0
m-0
min-w-0
`;

export const QuestionLegend = tw.legend`
w-full
text-sm
font-medium
text-black
mb-1

md:text-base
`;

export const OptionsGroup = tw.div`
w-full
flex
flex-col
gap-2
`;

export const OptionLabel = tw.label`
w-full
flex
items-center
gap-2
text-sm
text-black
cursor-pointer

md:text-base
`;

export const OptionInput = tw.input`
w-4
h-4
shrink-0
cursor-pointer
accent-[#ec5691]
`;

export const Input = tw.input`
w-full
p-3
rounded-lg
bg-white
border
border-mbr-gray-30
text-black
text-sm

md:text-base
`;

export const TextArea = tw.textarea`
w-full
p-3
rounded-lg
bg-white
border
border-mbr-gray-30
text-black
text-sm
resize-y
min-h-[120px]

md:text-base
`;

export const Grid = tw.div`
w-full
grid
grid-cols-1
gap-3

md:grid-cols-2
`;

export const Label = tw.label`
w-full
flex
flex-col
gap-1
text-black
text-sm
font-medium

md:text-base
`;

export const Select = tw.select`
w-full
p-3
rounded-lg
bg-mbr-gray-10
text-black
text-sm

md:text-base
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
[&>svg]:text-[#f21a6f]
`;

export const EmptyState = tw.div`
w-full
flex
flex-col
items-start
gap-3
rounded-xl
border
border-dashed
border-mbr-gray-30
bg-white
p-4
text-sm
text-mbr-gray-80
`;

export const Footer = tw.div`
w-full
flex
items-center
justify-end
gap-2

md:gap-4
`;

export const FooterActions = tw.div`
flex
items-center
justify-end
gap-2
ml-auto

md:gap-4
`;

export const Button = tw.button<{ $variant: "primary" | "secondary" }>`
px-4
py-2
rounded-lg
font-semibold
text-sm
cursor-pointer
disabled:cursor-not-allowed
disabled:opacity-70

${(props) =>
  props.$variant === "primary"
    ? "bg-mbr-green-30 text-white"
    : "bg-mbr-gray-50 text-white"}

md:text-base
md:px-6
md:py-3
`;

export const StepProgress = tw.div`
w-full
flex
flex-col
gap-2
`;

export const StepProgressText = tw.p`
text-sm
text-mbr-gray-80
font-medium
m-0

md:text-base
`;

export const StepsList = tw.ol`
w-full
flex
items-center
gap-1
overflow-x-auto
pb-1
m-0
pl-0
list-none

md:gap-2
`;

export const StepItem = tw.li`
flex
items-center
gap-1
shrink-0
`;

export const StepButton = tw.button<{ $active?: boolean; $completed?: boolean; $clickable?: boolean }>`
flex
items-center
gap-1
shrink-0
bg-transparent
border-0
p-0
text-left
disabled:opacity-100

${(props) => (props.$active || props.$completed ? "text-[#f21a6f]" : "text-mbr-gray-60")}
${(props) => (props.$clickable ? "cursor-pointer hover:opacity-80" : "cursor-default")}

focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#ec5691]/60
focus-visible:rounded-lg
`;

export const StepCircle = tw.span<{ $active?: boolean; $completed?: boolean }>`
w-7
h-7
rounded-full
flex
items-center
justify-center
text-xs
font-semibold
border-2

${(props) =>
  props.$active
    ? "bg-[#ec5691] text-white border-[#ec5691]"
    : props.$completed
      ? "bg-mbr-green-30 text-white border-mbr-green-30"
      : "bg-white text-mbr-gray-60 border-mbr-gray-40"}

md:w-8
md:h-8
md:text-sm
`;

export const StepLabel = tw.span`
text-xs
font-medium
whitespace-nowrap

md:text-sm
`;

export const StepConnector = tw.span<{ $completed?: boolean }>`
hidden
w-4
h-0.5
shrink-0

${(props) => (props.$completed ? "bg-mbr-green-30" : "bg-mbr-gray-40")}

sm:block
md:w-6
`;

export const FormSkeletonCard = tw.div`
w-full
md:w-[85%]
px-4
py-8
rounded-2xl
border-2
border-[#ec5691]/40
bg-white
animate-pulse
flex
flex-col
gap-3

md:px-6
md:py-10
`;

export const FormSkeletonLine = tw.div`
h-5
rounded-md
bg-mbr-gray-30
`;

export const FormSkeletonGrid = tw.div`
w-full
grid
grid-cols-1
gap-3

md:grid-cols-2
`;
