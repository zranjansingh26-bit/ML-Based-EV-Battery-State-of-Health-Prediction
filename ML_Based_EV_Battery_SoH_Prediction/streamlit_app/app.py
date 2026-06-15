
import streamlit as st

st.title("EV Battery State of Health Prediction")

uploaded_file = st.file_uploader("Upload Battery CSV File")

if uploaded_file:
    st.success("File uploaded successfully!")
    st.write("Prediction module will run here.")
