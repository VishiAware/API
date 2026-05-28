
import {test,expect} from '@playwright/test';


test("POST meehod to create Booking:- ", async({request})=>
{
// request body
const requestBody = {

    firstname: "AA",
    lastname : "Aware",
    totalprice : 300,
    depositpaid : true,
    bookingdates : {
        checkin : "2026-05-26",
        checkout : "2019-05-27"
    },
    additionalneeds : "Breakfast"
}

// Send POST request

const response = await request.post("https://restful-booker.herokuapp.com/booking",{data:requestBody})

const responseBody = await response.json()
console.log(responseBody)

// validate status
expect(response.ok()).toBeTruthy();
expect(response.status()).toBe(200)

// Validate response body attributes
expect(responseBody).toHaveProperty("bookingid")
expect(responseBody).toHaveProperty("booking")
expect(responseBody).toHaveProperty("booking.additionalneeds")
expect(responseBody.booking).toMatchObject(requestBody)


//Validate bookinig details
const bookingDetails = responseBody.booking

expect(bookingDetails).toMatchObject(requestBody)

})///