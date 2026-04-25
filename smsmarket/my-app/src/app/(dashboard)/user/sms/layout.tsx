import SmsHistory from "@/components/sms/SmsHistory"

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
    {children}
    <div className="mt-4">
    <SmsHistory/>
    </div>
    </>
  )
}

export default layout