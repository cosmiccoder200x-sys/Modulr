import HistoryView from "@/components/typing/HistoryView";
import { PRODUCT_NAME } from "@/lib/branch";

export const metadata = {
  title: `Typing History — ${PRODUCT_NAME}`,
  description: "Every typing test you have taken, with filters and your local record.",
};

export default function TypingHistoryPage() {
  return <HistoryView />;
}
