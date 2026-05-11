export interface CardData {
  id: string;
  headline: string;
  body: string;
  status: "verified" | "pending" | "flagged" | "disputed";
  category: string;
  date: string;
  source: string;
  amount: string;
  merchant: string;
  account: string;
  discrepancy?: string;
}

export const cards: CardData[] = [
  {
    id: "1",
    headline: "Coffee purchase flagged — amount mismatch",
    body: "A $4.50 charge at Starbucks was recorded as $5.00 on the bank statement. The receipt photo confirms the lower amount. Flagged for user review.",
    status: "flagged",
    category: "discrepancy",
    date: "2025-03-28",
    source: "Bank of America",
    amount: "$4.50",
    merchant: "Starbucks #28471",
    account: "Checking ****1234",
    discrepancy: "$0.50 overcharge"
  },
  {
    id: "2",
    headline: "Grocery run verified — receipt matches statement",
    body: "A $67.23 transaction at Trader Joe's matches both the receipt image and the bank statement. No action needed.",
    status: "verified",
    category: "verified",
    date: "2025-03-27",
    source: "Chase",
    amount: "$67.23",
    merchant: "Trader Joe's #123",
    account: "Checking ****5678"
  },
  {
    id: "3",
    headline: "Subscription charge doubled — disputed",
    body: "A monthly Spotify subscription was charged twice ($9.99 each) on the same day. User submitted dispute with receipt evidence.",
    status: "disputed",
    category: "fraud",
    date: "2025-03-26",
    source: "Capital One",
    amount: "$19.98",
    merchant: "Spotify USA",
    account: "Credit ****9012",
    discrepancy: "Duplicate charge"
  },
  {
    id: "4",
    headline: "Gas station pending — waiting for bank confirmation",
    body: "A $45.00 hold at Shell appears on the bank statement but the receipt shows $43.50. The difference may be a pre-authorization hold. Awaiting settlement.",
    status: "pending",
    category: "pending",
    date: "2025-03-25",
    source: "Wells Fargo",
    amount: "$43.50",
    merchant: "Shell #4412",
    account: "Checking ****3456"
  },
  {
    id: "5",
    headline: "Online order refund not posted",
    body: "A $29.99 refund from Amazon was issued on March 20 but hasn't appeared on the bank statement after 5 business days. User flagged for follow-up.",
    status: "flagged",
    category: "refund",
    date: "2025-03-24",
    source: "Discover",
    amount: "$29.99",
    merchant: "Amazon.com",
    account: "Credit ****7890",
    discrepancy: "Refund missing"
  },
  {
    id: "6",
    headline: "Textbook purchase verified — large transaction",
    body: "A $180.75 purchase at the campus bookstore matches the receipt. The transaction was flagged for review due to amount but verified.",
    status: "verified",
    category: "verified",
    date: "2025-03-23",
    source: "PNC Bank",
    amount: "$180.75",
    merchant: "University Bookstore",
    account: "Checking ****2345"
  },
  {
    id: "7",
    headline: "Uber ride surge charge disputed",
    body: "A $22.50 Uber ride was charged at $34.00 due to surge pricing. The user claims the app showed no surge at booking. Receipt shows base fare.",
    status: "disputed",
    category: "fraud",
    date: "2025-03-22",
    source: "Citibank",
    amount: "$22.50",
    merchant: "Uber BV",
    account: "Credit ****6789",
    discrepancy: "$11.50 surge discrepancy"
  },
  {
    id: "8",
    headline: "Laundry card reload pending",
    body: "A $20.00 reload on a campus laundry card was deducted from the bank account but the card balance hasn't updated. Receipt photo attached.",
    status: "pending",
    category: "pending",
    date: "2025-03-21",
    source: "US Bank",
    amount: "$20.00",
    merchant: "Campus Laundry Services",
    account: "Checking ****8901"
  },
  {
    id: "9",
    headline: "Restaurant tip adjusted — unauthorized",
    body: "A $15.00 tip was added to a $45.00 dinner bill after signing, making it $60.00. The user only authorized $5.00 tip. Flagged as potential fraud.",
    status: "flagged",
    category: "fraud",
    date: "2025-03-20",
    source: "Bank of America",
    amount: "$50.00",
    merchant: "Olive Garden #332",
    account: "Credit ****4567",
    discrepancy: "$10.00 unauthorized tip"
  },
  {
    id: "10",
    headline: "Monthly rent payment verified",
    body: "The $850.00 rent payment to Campus Edge Apartments matches the receipt and the bank statement. All good.",
    status: "verified",
    category: "verified",
    date: "2025-03-19",
    source: "Chase",
    amount: "$850.00",
    merchant: "Campus Edge Apartments",
    account: "Checking ****5678"
  },
  {
    id: "11",
    headline: "ATM fee charged incorrectly",
    body: "A $3.00 out-of-network ATM fee was charged despite using an in-network machine. Receipt shows the ATM location is in-network. Dispute filed.",
    status: "disputed",
    category: "fee",
    date: "2025-03-18",
    source: "Wells Fargo",
    amount: "$3.00",
    merchant: "ATM - Student Union",
    account: "Checking ****3456",
    discrepancy: "Incorrect fee"
  },
  {
    id: "12",
    headline: "Food delivery missing items — refund partial",
    body: "A $24.00 DoorDash order was missing an item worth $8.00. The refund was issued but hasn't hit the bank yet. Pending.",
    status: "pending",
    category: "refund",
    date: "2025-03-17",
    source: "Capital One",
    amount: "$24.00",
    merchant: "DoorDash",
    account: "Credit ****9012"
  },
  {
    id: "13",
    headline: "Gym membership renewal — double charge",
    body: "The monthly $35.00 gym membership was charged twice on the same day. Receipt shows single authorization. Flagged.",
    status: "flagged",
    category: "fraud",
    date: "2025-03-16",
    source: "PNC Bank",
    amount: "$70.00",
    merchant: "Campus Fitness Center",
    account: "Checking ****2345",
    discrepancy: "Duplicate charge"
  },
  {
    id: "14",
    headline: "Library fine paid — verified",
    body: "A $2.50 late fee at the university library matches the receipt. No issues.",
    status: "verified",
    category: "verified",
    date: "2025-03-15",
    source: "US Bank",
    amount: "$2.50",
    merchant: "University Library",
    account: "Checking ****8901"
  },
  {
    id: "15",
    headline: "Online tutoring charge — amount mismatch",
    body: "A $40.00 tutoring session was billed at $45.00. The receipt shows the agreed rate. Flagged for user to dispute.",
    status: "flagged",
    category: "discrepancy",
    date: "2025-03-14",
    source: "Discover",
    amount: "$40.00",
    merchant: "Chegg Tutors",
    account: "Credit ****7890",
    discrepancy: "$5.00 overcharge"
  },
  {
    id: "16",
    headline: "Campus parking permit renewal pending",
    body: "A $120.00 annual parking permit renewal was deducted but the permit isn't active yet. Receipt confirms payment. Awaiting university confirmation.",
    status: "pending",
    category: "pending",
    date: "2025-03-13",
    source: "Bank of America",
    amount: "$120.00",
    merchant: "University Parking Services",
    account: "Checking ****1234"
  },
  {
    id: "17",
    headline: "Electronics purchase — price match error",
    body: "A $250.00 laptop charger was charged at $300.00. The receipt shows a price match that wasn't applied. Dispute in progress.",
    status: "disputed",
    category: "fraud",
    date: "2025-03-12",
    source: "Citibank",
    amount: "$250.00",
    merchant: "Best Buy #101",
    account: "Credit ****6789",
    discrepancy: "$50.00 price mismatch"
  },
  {
    id: "18",
    headline: "Coffee subscription charge verified",
    body: "A $15.00 monthly coffee subscription at a local cafe matches the receipt and statement. All good.",
    status: "verified",
    category: "verified",
    date: "2025-03-11",
    source: "Chase",
    amount: "$15.00",
    merchant: "Brew & Bean",
    account: "Checking ****5678"
  },
  {
    id: "19",
    headline: "Medical copay — receipt missing",
    body: "A $25.00 copay was charged at the campus health center but the receipt photo is blurry. Pending manual review.",
    status: "pending",
    category: "pending",
    date: "2025-03-10",
    source: "Aetna / PNC Bank",
    amount: "$25.00",
    merchant: "Campus Health Center",
    account: "Checking ****2345"
  },
  {
    id: "20",
    headline: "Streaming service free trial ended — charged early",
    body: "A $12.99 charge for Hulu appeared 2 days before the free trial ended. Receipt shows trial start date. Flagged for dispute.",
    status: "flagged",
    category: "fraud",
    date: "2025-03-09",
    source: "Capital One",
    amount: "$12.99",
    merchant: "Hulu LLC",
    account: "Credit ****9012",
    discrepancy: "Early charge"
  }
];
// tweak
// recheck this
