# 1Fi Full Stack Assignment
## simple full stack application built built with Next.js, MongoDB, and Tailwind CSS.
## user can check products and  colors and can select emi plans as per need. 

# Features
- Product listing
- dedicated page url per page
- direct data fetch from database by api
- Responsive and simple UI

# Tech Stack
- Next js
- Tailwind CSS
-MongoDB + Mongoose

# Installation
 ```bash
 npm install
npm run dev
```
# Environment Variables
```bash
MONGODB_URI=
NEXT_PUBLIC_API_URL=
```

# Pages
- home page (items listning )`/`
- product page (with dedicated url)`/products/_id`
# Api Routes 
- Get all Products `/api/products` Method GET 
- Example expected Response
```bash
[
    {
        "_id": "6998aae15591c8cea6c981b5",
        "name": "Poco F7 5G",
        "mrp": 35999,
        "price": 33999,
        "image": [
            {
                "color": "Frost White",
                "url": "pocof7FrostWhite.png",
                "_id": "6998aae15591c8cea6c981b6"
            },
            {
                "color": "Cyber Silver Edition",
                "url": "pocof7CyberSilver.png",
                "_id": "6998aae15591c8cea6c981b7"
            },
            {
                "color": "Phantom Black",
                "url": "pocof7PhantomBlack.png",
                "_id": "6998aae15591c8cea6c981b8"
            }
        ],
        "__v": 0
    },{...},{...}
    

]
```
- to Create Product `/api/products/Create` Method POST
- example Data to send in Request 
```bash
{
    "name": "Apple iPhone 17 ",
    "mrp": 89999,
    "price": 82900,
    "image": [
        {
            "color": "Sage",
            "url": "iphone17Sage.png"
        },
        {
            "color": "Mist Blue",
            "url": "iphone17MistBlue.png"
        },
        {
            "color": "Lavender",
            "url": "iphone17Lavender.png"
        }
    ]
}
```
-   After successfull createion you will get same data back in response
# find single Product
- `/api/products/_id` MEthod GET
- example response you will get 
```bash 
{
    "_id": "6998aae15591c8cea6c981b5",
    "name": "Poco F7 5G",
    "mrp": 35999,
    "price": 33999,
    "image": [
        {
            "color": "Frost White",
            "url": "pocof7FrostWhite.png",
            "_id": "6998aae15591c8cea6c981b6"
        },
        {
            "color": "Cyber Silver Edition",
            "url": "pocof7CyberSilver.png",
            "_id": "6998aae15591c8cea6c981b7"
        },
        {
            "color": "Phantom Black",
            "url": "pocof7PhantomBlack.png",
            "_id": "6998aae15591c8cea6c981b8"
        }
    ],
    "__v": 0
}
```
# save User selected Plan
- `/api/products/Create/query/` Method POST
- example data to send in request
``` bash
 {
        "contact": "testuser",
        "mrp": 89999,
        "price": 82900,
        "modal": [
            {
                "color": "Sage",
                "url": "iphone17Sage.png",
                "name": "Apple iPhone 17 ",
                  }
        ],
        "emiDetails": [
            {
                "emi": 2675,
                "months": 36,
                "interest": 10,
                "total": 96300,
                
            }
        ],
      
    }

```
- response you will get back 
```bash
 {
        "_id": "699af690e489b7f9e7cd8180",
        "contact": "testuser",
        "mrp": 89999,
        "price": 82900,
        "modal": [
            {
                "color": "Sage",
                "url": "iphone17Sage.png",
                "name": "Apple iPhone 17 ",
                "_id": "699af690e489b7f9e7cd8181"
            }
        ],
        "emiDetails": [
            {
                "emi": 2675,
                "months": 36,
                "interest": 10,
                "total": 96300,
                "_id": "699af690e489b7f9e7cd8182"
            }
        ],
        "__v": 0
    }
```
# Check all Avalable saved data 
- `/api/products/Create/query/` Method GET
- Example 
```bash
 [{
        "_id": "699ad3eba0798121ed7ca877",
        "contact": "aksldfjl;asdf",
        "mrp": 149999,
        "price": 149999,
        "modal": [
            {
                "color": "Green",
                "url": "s23ultraGreen.png",
                "_id": "699ad3eba0798121ed7ca878"
            }
        ],
        "emiDetails": [
            {
                "emi": 4840,
                "months": 36,
                "interest": 10,
                "total": 174240,
                "_id": "699ad3eba0798121ed7ca879"
            }
        ],
        "__v": 0
    },{...},{...}]
```

