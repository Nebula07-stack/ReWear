import streamlit as st 
import mylibrary
import pandas as pd

st.write("Greatest Roller-skate Tickets")

st.subheader("Enter your details to confirm")
name = st.text_input("Full Name")
email = st.text_input("Email Address")
notes = st.text_area("Additional Notes (Optional)")

st.subheader("Ticket Section")
st.number_input("Number of :rainbow[adults]", min_value=0, max_value=20, step=1, key="adults")
st.number_input("Number of :rainbow[children]", min_value=0, max_value=10, step=1, key="children")
st.slider("How many pairs of :rainbow[shoes] do you want to rent?", min_value=0, max_value=30, step=1, key="rental")

st.subheader("Hours")
hours = st.radio( 
    label = "Hours Range (per entry)",
    options = [":red[8:00 ~ 17:00]", ":blue[17:00 ~ 1:00]"]
)
st.write("Hours Selected: ", hours)

st.subheader("Days")
days = st.radio( 
    label = "Days (per entry)",
    options = [":red[Monday]", 
                ":orange[Tuesday]", 
                ':yellow[Wednesday]', 
                ':green[Thursday]',
                ':blue[Friday]',
                'Saturday',
                'Sunday']
)
st.write("Day Selected: ", days)

if st.button('Get Total'):
    st.write('Calculating Your Total ...')

    adults = st.session_state.adults
    children = st.session_state.children 
    rental = st.session_state.rental 

    adults_price, children_price = mylibrary.calculate_total(adults, children, hours, days)
    shoes_cost = mylibrary.shoe_guides(st.session_state.rental)

    total_price = adults_price + children_price + shoes_cost

    st.subheader("Customer Details")
    df_customer = {
        "Name": name,
        "Email": email,
        "Notes": notes if notes else 'None'
    }

    st.table(df_customer)

    st.subheader('Order & Price Summary')
    df_booking = {
        "Total Price for Adults": adults_price,
        "Children Price": children_price,
        "Hours Selected": hours,
        "Day Selected": days,
        "Shoes Rental Cost": shoes_cost,
        "Total to Pay": total_price
    }

    st.table(df_booking)

    st.write('Calculation Completed. Hope you have a great day!')
else:
    st.write('Please Key In The Quantity')