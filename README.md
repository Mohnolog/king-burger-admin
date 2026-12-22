# King Burger - Front Admin

Application d'administration pour la gestion de King Burger.

## 📁 Arborescence du projet

```text      
admin                          
├─ docs                        
│  └─ schema-architecture.png  
├─ public                      
│  └─ _redirects               
├─ src                         
│  ├─ assets                   
│  │  └─ admin_assets          
│  │     ├─ add_icon.png       
│  │     ├─ assets.js          
│  │     ├─ logo.svg           
│  │     ├─ order_icon.png     
│  │     ├─ parcel_icon.png    
│  │     ├─ profile_image.png  
│  │     └─ upload_area.png    
│  ├─ components               
│  │  ├─ layout                
│  │  │  └─ Layout.jsx         
│  │  ├─ navbar                
│  │  │  ├─ Navbar.css         
│  │  │  └─ Navbar.jsx         
│  │  ├─ sidebar               
│  │  │  ├─ Sidebar.css        
│  │  │  └─ Sidebar.jsx        
│  │  └─ trainingBanner        
│  │     ├─ TrainingBanner.css 
│  │     └─ TrainingBanner.jsx 
│  ├─ hooks                    
│  │  └─ useCategories.js      
│  ├─ pages                    
│  │  ├─ Add                   
│  │  │  ├─ Add.css            
│  │  │  └─ Add.jsx            
│  │  ├─ Categories            
│  │  │  ├─ Categories.css     
│  │  │  └─ Categories.jsx     
│  │  ├─ Home                  
│  │  │  ├─ Home.css           
│  │  │  └─ Home.jsx           
│  │  ├─ List                  
│  │  │  ├─ List.css           
│  │  │  └─ List.jsx           
│  │  ├─ Login                 
│  │  │  ├─ Login.css          
│  │  │  └─ Login.jsx          
│  │  └─ Orders                
│  │     ├─ Orders.css         
│  │     └─ Orders.jsx         
│  ├─ App.css                  
│  ├─ App.jsx                  
│  ├─ index.css                
│  └─ main.jsx                 
├─ eslint.config.js            
├─ index.html                  
├─ package.json                
├─ README.md                   
├─ vite.config.js              
└─ yarn.lock                   
```           


## 🗺️ Schéma d'architecture

![Architecture Front-end](./docs/schema-architecture.png)



Projet complet d'application de commande de burgers (Stack MERN).

## 🚀 Démarrage en local

### 1. front-end

```bash
cd admin
yarn
yarn dev
```


## 🌐 Liens de Production
- **Client :** https://king-burger-client.netlify.app

- **Admin :** https://king-burger-admin.netlify.app

- **Back-end API :** https://king-burger-back-end.onrender.com