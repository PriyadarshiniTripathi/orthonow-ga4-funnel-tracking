This project demonstrates a GTM and GA4 event tracking implementation for OrthoNow's website.

Features:
- 3-Step Appointment Booking Form
- Call Now Tracking
- WhatsApp Click Tracking
- Patient Guide Download Tracking
- Clinic Page View Tracking
- Blog Scroll Tracking

| Event Name             | Trigger      | Parameters                                    | GA4 Report      |
| ---------------------- | ------------ | --------------------------------------------- | --------------- |
| booking_step_complete  | Custom Event | step_number, clinic_location, specialty       | Funnel          |
| booking_completed      | Custom Event | booking_id, clinic_location, specialty        | Conversion      |
| call_now_click         | Click        | phone_number, page_location, clinic_location  | Engagement      |
| whatsapp_click         | Click        | page_location, clinic_location, destination   | Engagement      |
| patient_guide_download | Click        | guide_name, user_name, phone_number           | Lead Generation |
| clinic_page_view       | Page View    | clinic_location, city, specialty              | Landing Pages   |
| blog_scroll            | Scroll       | article_title, scroll_depth, article_category | Engagement      |


