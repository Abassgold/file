'use client';

import { useState } from "react";

const CopyWallet = ({ text }: { text: string }) => {
  const [copy, setCopy] = useState(false)
  const getCopy = () => {
    setCopy(true);
    navigator.clipboard.writeText(text)
    setTimeout(() => {
      setCopy(false)
    }, 1000);
  }
  return (
    <button
      onClick={getCopy}
      disabled={copy}
      className="text-xs cursor-pointer bg-teal-600 hover:bg-teal-700 text-white px-2 py-1 rounded-md transition"
    >
      {copy ? 'Copied!' : 'Copy'}
    </button>
  )
}

export default CopyWallet;