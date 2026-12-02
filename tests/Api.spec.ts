import{expect, test} from '@playwright/test'
const base_url="https://restful-booker.herokuapp.com/booking"
test.skip("create booking", async({request})=>{
const payload={
    "firstname" : "Riddhi",
    "lastname" : "Parida",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-11-20",
        "checkout" : "2026-11-21"
    },
    "additionalneeds" : "Breakfast"
};
const response=await request.post(base_url,{data:payload});
const responsebody=await response.json();
console.log(responsebody);
 expect(response.status()).toBe(200);
expect(response.statusText()).toBe("OK");
expect(responsebody).toHaveProperty("booking")
const bookings=responsebody.booking
expect(bookings).toMatchObject({"firstname" : "Riddhi",
    "lastname" : "Parida",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-11-20",
        "checkout" : "2026-11-21"
    },
    "additionalneeds" : "Breakfast"})
});