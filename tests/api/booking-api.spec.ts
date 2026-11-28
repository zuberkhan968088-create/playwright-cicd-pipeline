import{test,expect} from'@playwright/test';
test('POST - Create a new booking',async({request})=>{
    const response= await request.post('https://restful-booker.herokuapp.com/booking',{
        data:{
            firstname:'Mohammed',
            lastname:'Zuber',
            totalprice:1500,
            depositpaid:true,
            bookingdates:{
                checkin:'2023-01-01',
                checkout:'2023-01-02'
            },
            additionalneeds:'Breakfast'
        }
    }
    );

        expect(response.status()).toBe(200);
        const responseBody=await response.json();
        console.log('Booking Created:', responseBody);
        expect(responseBody.bookingid).toBeTruthy();
        expect(responseBody.booking.firstname).toBe('Mohammed');
        expect(responseBody.booking.lastname).toBe('Zuber');
        expect(responseBody.booking.totalprice).toBe(1500);
        expect(responseBody.booking.depositpaid).toBe(true);
    });