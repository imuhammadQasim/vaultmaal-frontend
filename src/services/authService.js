import {setCookie} from "@/helpers/common";
import {Fetch} from "@/helpers/fetchWrapper";

const authService = {
    _url: `${process.env.NEXT_PUBLIC_USER_API}`,
    _login: `${process.env.NEXT_PUBLIC_USER_API_AUTH}`,
    _booking: `${process.env.NEXT_PUBLIC_LISTING_URL}`,

    async signUp(payload) {
        let res = await Fetch.post(`${this._url}/register-customer`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },

    async login({email = "", password = ""}) {
        let res = await Fetch.post(`${this._login}/customer-login`, {
            email,
            password,
        });
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async sendOtp(payload) {
        let res = await Fetch.post(`${this._login}/send-otp`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async verifyOtp(payload) {
        let res = await Fetch.post(`${this._login}/verify-otp`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async updatePassword(payload) {
        let res = await Fetch.patch(`${this._login}/change-password`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async changePassword(payload) {
        let res = await Fetch.patch(`${this._booking}/update-password`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async updateUserInfo(payload) {
        let res = await Fetch.patch(`${this._booking}/update-customer`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },

    async resentOtp(email) {
        let res = await Fetch.post(`${this._url}/auth/resend-otp`, email);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getCurrentUser() {
        let res = await Fetch.get(`${this._login}/customer-details`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async removeUserJwt() {
        let res = await Fetch.get(`${this._login}/logout-customer`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async booking(payload) {
        let res = await Fetch.post(`${this._booking}/create-booking`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },

    async addWishList(payload) {
        let res = await Fetch.post(`${this._booking}/add-in-wishlist`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async removeWishList(payload) {
        let res = await Fetch.delete(`${this._booking}/remove-from-wishlist/${payload}`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAllWishList(getAll = true, page = 1, pageSize = 10) {
        let res = await Fetch.get(
            `${this._booking}/get-wishlist?page=${page}&itemsPerPage=${pageSize}&getAll=${getAll}`
        );
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getFeaturedListing() {
        let res = await Fetch.get(`${this._booking}/get-featured-rentals`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAllListing(searchQuery) {
        let res = await Fetch.get(
            `${this._booking}/get-all-listings?page=${searchQuery.page}&itemsPerPage=${searchQuery.pageSize}&getAll=false&city=${searchQuery.city}&checkInDate=${searchQuery.checkInDate}&checkOutDate=${searchQuery.checkOutDate}&noOfGuests=${searchQuery.noOfGuests}&noOfBathrooms=${searchQuery.noOfBathrooms}&noOfBedrooms=${searchQuery.noOfBedrooms}&productType=${searchQuery.productType}&minPrice=${searchQuery.minPrice}&maxPrice=${searchQuery.maxPrice}`
        );
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAllFutureBooking() {
        let res = await Fetch.get(`${this._booking}/get-future-bookings`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAllPastBookings(page = 1, pageSize = 10) {
        let res = await Fetch.get(
            `${this._booking}/get-past-bookings?page=${page}&itemsPerPage=${pageSize}&getAll=false`
        );
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getTestimonials(getAll = true, page = 1, pageSize = 10) {
        let res = await Fetch.get(
            `${this._booking}/get-all-testimonials?page=${page}&itemsPerPage=${pageSize}&getAll=${getAll}`
        );
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        // return message;

        throw new Error(message ?? "Something went wrong");
    },

    async applyHost(payload) {
        let res = await Fetch.post(`${this._booking}/apply-as-host`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },

    async getPropertyType() {
        let res = await Fetch.get(`${this._booking}/all-categories`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAllCities() {
        let res = await Fetch.get(`${this._booking}/all-cities`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        // return message;
        throw new Error(message ?? "Something went wrong");
    },
    async subscribeNewsLetter(payload) {
        let res = await Fetch.post(`${this._booking}/subscribe-newsletter`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async applyCoupon(payload) {
        let res = await Fetch.post(`${this._booking}/apply-coupon`, payload);

        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getStripeConfig() {
        let res = await Fetch.get(`${this._booking}/config`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async createPaymentIntent(payload) {
        let res = await Fetch.post(`${this._booking}/create-payment-intent`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async generalEnquiry(payload) {
        let res = await Fetch.post(`${this._booking}/create-general-enquiry`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async propertyEnquiry(payload) {
        let res = await Fetch.post(`${this._booking}/create-property-enquiry`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async getAccessToken() {
        let res = await Fetch.get(`${this._booking}/access-token`);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
    async paymentTransaction(payload) {
        let res = await Fetch.post(`${this._booking}/create-transaction`, payload);
        if (res.status >= 200 && res.status < 300) {
            res = await res.json();
            return res;
        }
        const {message} = await res.json();
        throw new Error(message ?? "Something went wrong");
    },
};
export default authService;
