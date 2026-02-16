
export  const calNights =(checkIn:Date,checkOut:Date)=>{
      const milliDay = checkIn.getTime() - checkOut.getTime() 
      const diffDay = Math.abs(milliDay / (1000*60*60*24))
      return diffDay
 }
export const calTolal =(checkIn:Date,checkOut:Date,price:number)=>{
    if(!checkIn || !checkOut) return
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const totalNights = calNights(checkInDate,checkOutDate)
    const total = totalNights * price
    return {total,totalNights}
 }