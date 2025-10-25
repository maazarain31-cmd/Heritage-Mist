import React from "react";

export default function TrackOrderPage({
  trackingID,
  setTrackingID,
  handleTrack,
  trackingResult,
  onClose,
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="p-6 bg-white rounded-lg w-96">
        <h3 className="mb-3 text-lg font-semibold">Track Your Order</h3>
        <input
          placeholder="Enter Tracking ID"
          className="w-full p-2 mb-2 border rounded"
          value={trackingID}
          onChange={(e) => setTrackingID(e.target.value)}
        />
        <button
          onClick={handleTrack}
          className="w-full py-2 mb-2 text-white bg-gray-800 rounded"
        >
          Track
        </button>

        {trackingResult && (
          <div className="p-2 mt-2 border rounded">
            <p><b>Status:</b> {trackingResult.status}</p>
            <p><b>Message:</b> {trackingResult.message}</p>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-2 mt-3 text-white bg-red-500 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}
