import tw from "tailwind-styled-components";

export const Page = tw.div`
flex-1
min-w-0
w-full
flex
flex-col
gap-4
bg-mbr-gray-20
p-4
pb-10

md:gap-5
md:p-8
`;

export const Heading = tw.header`
flex
flex-col
gap-1
`;

export const HeadingRow = tw.div`
flex
flex-wrap
items-center
gap-2
`;

export const Title = tw.h1`
text-2xl
font-bold
text-[#1D2433]

md:text-3xl
`;

export const Subtitle = tw.p`
text-sm
text-[#5B6478]
`;

export const SectionTitle = tw.h2`
text-lg
font-bold
text-[#1D2433]
`;

export const Muted = tw.p`
text-sm
text-[#5B6478]
`;

export const Strong = tw.span`
font-bold
text-[#1D2433]
`;

export const Toolbar = tw.div`
flex
flex-wrap
items-center
gap-2
`;

export const Spacer = tw.div`
hidden
flex-1

sm:block
`;

export const Tabs = tw.div`
flex
flex-wrap
gap-2
`;

export const Tab = tw.button<{ $active?: boolean }>`
rounded-full
px-4
py-2
text-sm
font-bold
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]

${(props) => (props.$active ? "bg-[#EC5691] text-white" : "bg-white text-[#5B6478]")}
`;

export const Filters = tw.div`
flex
flex-wrap
items-center
gap-2
`;

export const FilterLabel = tw.label`
inline-flex
items-center
gap-2
text-sm
font-bold
text-[#1D2433]
`;

export const Select = tw.select`
h-10
rounded-xl
border
border-[#CCD2DD]
bg-[#F8F9FB]
px-3
text-sm
font-semibold
text-[#1D2433]
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]
`;

export const FieldSelect = tw.select`
h-10
w-full
rounded-xl
border
border-[#CCD2DD]
bg-[#F8F9FB]
px-3
text-sm
font-semibold
text-[#1D2433]
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]
`;

export const Field = tw.label`
flex
flex-col
gap-1
text-sm
font-bold
text-[#1D2433]
`;

export const Input = tw.input`
min-h-10
w-full
rounded-xl
border
border-[#CCD2DD]
bg-[#F8F9FB]
px-3
py-2
text-sm
font-semibold
text-[#1D2433]
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]
`;

export const TextArea = tw.textarea`
min-h-20
w-full
resize-y
rounded-xl
border
border-[#CCD2DD]
bg-[#F8F9FB]
px-3
py-2
text-sm
font-semibold
text-[#1D2433]
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]
`;

export const Button = tw.button<{ $variant?: "primary" | "pink" | "danger" | "ghost"; $size?: "sm" }>`
inline-flex
items-center
justify-center
gap-2
rounded-xl
font-bold
disabled:cursor-not-allowed
disabled:opacity-40
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]

${(props) => (props.$size === "sm" ? "min-h-8 px-2.5 py-1 text-xs" : "min-h-10 px-3.5 py-2 text-sm")}
${(props) => {
  if (props.$variant === "primary") return "bg-[#1E9E5A] text-white";
  if (props.$variant === "pink") return "bg-[#EC5691] text-white";
  if (props.$variant === "danger") return "bg-[#FDE8E8] text-[#C53030]";
  return "bg-[#EEF0F5] text-[#1D2433]";
}}
`;

export const KpiGrid = tw.div`
grid
grid-cols-1
gap-3

sm:grid-cols-2

xl:grid-cols-4
`;

export const Split = tw.div`
grid
grid-cols-1
gap-3

xl:grid-cols-2
`;

export const Triple = tw.div`
grid
grid-cols-1
gap-3

lg:grid-cols-[minmax(0,1.2fr)_minmax(120px,0.6fr)_minmax(0,1.2fr)]
`;

export const Card = tw.section`
flex
flex-col
gap-3
rounded-2xl
bg-white
p-4
shadow-sm

md:p-5
`;

export const KpiCard = tw.article`
rounded-2xl
bg-white
px-4
py-3.5
shadow-sm
`;

export const KpiValue = tw.p`
text-3xl
font-bold
leading-none
text-[#C9407A]
`;

export const KpiLabel = tw.p`
mt-1
text-sm
text-[#5B6478]
`;

export const Stack = tw.div`
flex
flex-col
gap-3
`;

export const TableWrap = tw.div`
w-full
overflow-x-auto
`;

export const Table = tw.table`
w-full
min-w-[720px]
border-collapse
text-sm
`;

export const Th = tw.th`
border-b-2
border-[#E4E7EE]
px-2
py-2
text-left
text-xs
font-bold
uppercase
tracking-wide
text-[#C9407A]
`;

export const Tr = tw.tr<{ $inactive?: boolean }>`
${(props) => (props.$inactive ? "opacity-60" : "")}
`;

export const Td = tw.td`
border-b
border-[#E4E7EE]
px-2
py-2.5
align-middle
text-[#1D2433]
`;

export const Tag = tw.span<{ $tone?: "ok" | "warn" | "error" | "info" | "pink" | "neutral" }>`
inline-flex
items-center
gap-1
whitespace-nowrap
rounded-full
px-2
py-0.5
text-xs
font-bold

${(props) => {
  if (props.$tone === "ok") return "bg-[#E3F5EB] text-[#13693C]";
  if (props.$tone === "warn") return "bg-[#FFF6DD] text-[#8A5A12]";
  if (props.$tone === "error") return "bg-[#FDE8E8] text-[#C53030]";
  if (props.$tone === "info") return "bg-[#E6EFFA] text-[#1F5FAE]";
  if (props.$tone === "pink") return "bg-[#FDE7F0] text-[#C9407A]";
  return "bg-[#EEF0F5] text-[#5B6478]";
}}
`;

export const TagRow = tw.div`
flex
flex-wrap
items-center
gap-1.5
`;

export const Alert = tw.div<{ $tone: "info" | "warn" | "error" }>`
flex
items-start
gap-2
rounded-xl
border-l-4
px-3
py-3
text-sm
text-[#1D2433]

${(props) => {
  if (props.$tone === "error") return "border-[#C53030] bg-[#FDE8E8]";
  if (props.$tone === "warn") return "border-[#B7791F] bg-[#FFF6DD]";
  return "border-[#1F5FAE] bg-[#E6EFFA]";
}}
`;

export const SceneGrid = tw.div`
grid
grid-cols-1
gap-3

md:grid-cols-2

xl:grid-cols-3
`;

export const SceneCard = tw.article<{ $inactive?: boolean }>`
flex
flex-col
overflow-hidden
rounded-2xl
bg-white
shadow-sm

${(props) => (props.$inactive ? "opacity-60" : "")}
`;

export const SceneStripe = tw.div`
h-20
`;

export const SceneBody = tw.div`
flex
flex-1
flex-col
gap-2
p-4
`;

export const Timeline = tw.div`
mt-2
flex
h-8
overflow-hidden
rounded-lg
border
border-[#E4E7EE]
`;

export const TimelineSegment = tw.div`
flex
items-center
justify-center
overflow-hidden
whitespace-nowrap
px-1
text-[11px]
font-bold
text-white
`;

export const EditorLayout = tw.div`
grid
grid-cols-1
gap-4

xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)]
`;

export const PreviewCard = tw.aside`
rounded-2xl
bg-white
p-4
shadow-sm

xl:sticky
xl:top-4
`;

export const ActionBar = tw.div`
sticky
bottom-0
z-20
mt-2
flex
flex-wrap
items-center
justify-end
gap-2
rounded-2xl
bg-white
p-3
shadow-[0_-2px_10px_rgba(0,0,0,0.06)]
`;

export const StepCard = tw.div`
mb-3
flex
flex-col
gap-3
rounded-xl
border
border-[#E4E7EE]
p-3
`;

export const Chips = tw.div`
flex
flex-wrap
gap-2
`;

export const Chip = tw.button<{ $on?: boolean }>`
rounded-full
border
px-3
py-1.5
text-sm
font-semibold
focus-visible:outline
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-[#1F5FAE]

${(props) => (props.$on ? "border-[#EC5691] bg-[#EC5691] text-white" : "border-[#CCD2DD] bg-white text-[#1D2433]")}
`;

export const CheckLabel = tw.label`
inline-flex
items-center
gap-2
text-sm
font-semibold
text-[#1D2433]
`;

export const InlineFields = tw.div`
flex
flex-wrap
items-center
gap-2
`;

export const RangeValue = tw.span`
text-xs
font-bold
text-[#5B6478]
`;

export const ModalBackdrop = tw.div`
fixed
inset-0
z-50
flex
items-start
justify-center
overflow-auto
bg-[#141823]/45
p-4
pt-16
`;

export const ModalCard = tw.div`
w-full
max-w-lg
rounded-2xl
bg-white
p-5
shadow-lg
`;

export const ModalTitle = tw.h2`
mb-3
text-lg
font-bold
text-[#1D2433]
`;

export const ChartNote = tw.p`
mt-1
text-xs
text-[#5B6478]
`;

export const NoPrint = tw.div`
print:hidden
`;

export const ReportHeader = tw.div`
flex
flex-wrap
items-end
gap-4
border-b-[3px]
border-[#EC5691]
pb-3
`;

export const ReportMeta = tw.p`
text-right
text-sm
text-[#1D2433]
`;

export const SrOnly = tw.span`
sr-only
`;

export const SkeletonBlock = tw.div`
h-64
animate-pulse
rounded-2xl
bg-white
`;

export const SkeletonLine = tw.div`
h-8
w-56
animate-pulse
rounded-lg
bg-white
`;

export const SkeletonTabs = tw.div`
flex
gap-2
`;

export const SkeletonPill = tw.div`
h-10
w-28
animate-pulse
rounded-full
bg-white
`;

export const SkeletonCard = tw.div`
h-24
animate-pulse
rounded-2xl
bg-white
`;

export const Legend = tw.p`
mt-2
text-xs
text-[#5B6478]
`;

export const PreviewLabel = tw.p`
mb-2
text-xs
font-bold
uppercase
tracking-wide
text-[#5B6478]
`;

export const ZoneStack = tw.div`
flex
flex-col
gap-3
`;
