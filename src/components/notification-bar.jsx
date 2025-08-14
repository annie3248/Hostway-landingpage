import { Link } from "react-router-dom";

export function NotificationBar() {
  return (
    <div className="bg-orange-400 text-white py-2 px-4 text-center text-sm">
      <span>
        Gmail Spam Policy Update: How to Ensure your Messages are Successfully
        Delivered to Gmail Accounts.{" "}
      </span>
      <Link to="#" className="underline hover:no-underline">
        Learn More.
      </Link>
    </div>
  );
}
