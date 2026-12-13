import pyrebase

print("*** Task 5 Activity Laptop ***")
"""
TODO 05.0 Fill in the same authentication details as your partner
""" 

## enter the email and password that is needed to authenticate access to the realtime database
email = ""
password = ""

## Go to Firebase: Settings --> General
## Copy the Javascript authentications details and paste onto {}
## Make it a python dictionary where the keys and values are all strings

config = {}

firebase = pyrebase.initialize_app(config)
auth = firebase.auth()
user = auth.sign_in_with_email_and_password(email, password)
db = firebase.database()
user = auth.refresh(user['refreshToken']) 

"""
TODO 05.1 With your partner decide what key your node should have
""" 

key = pass 


while True: 

    """
    TODO 05.2 Decide with your partner what values should represent the LED being on or off
    Then prompt the user with a message to ask for the desired action
    """

    """ 
    TODO 05.3 if the value entered by the user is valid, upload the data to firebase to your node
    else, tell the user that an invalid value was entered 
    """









###my_stream.close()



