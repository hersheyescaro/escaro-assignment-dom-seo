document.addEventListener('DOMContentLoaded', function() {
    
    const messages = [
        "Photography and videography are my passion and creative outlet.",  
        "Every frame tells a story.",  
        "Visual art turns everyday moments into something special.",  
        "Light, composition, and creativity shape my work.",  
        "From my lens to your eyes."  

    ];
    
    let currentMessageIndex = 0;
    
    const newServices = [
        "Video & Photo Editing that Tells Meaningful Stories",  
        "Exploring Creative Visuals with Emotion and Depth",  
        "Cinematic Concepts and Film-Inspired Projects",  
        "Keeping the Spark of Cinematography Alive, Ready to Grow Again"
    ];
    
    const newPersonalInfo = [
        "Even after moving on to college (with a different course), my passion for editing never left",
        "My cinematography side may have faded for now, but I know its still in me—and Im capable of even greater work when I return to it",
        "Loves capturing candid moments",
    ];
    
    let serviceIndex = 0;
    let infoIndex = 0;

    const changeTextBtn = document.getElementById('change-text-btn');
    const changeableText = document.getElementById('changeable-text');
    
    if (changeTextBtn && changeableText) {
        changeTextBtn.addEventListener('click', function() {
            currentMessageIndex = (currentMessageIndex + 1) % messages.length;
            changeableText.textContent = messages[currentMessageIndex];
            
            changeableText.style.transform = 'scale(1.05)';
            changeableText.style.color = '#ff91c7';
            
            setTimeout(() => {
                changeableText.style.transform = 'scale(1)';
                changeableText.style.color = '#8a8a8a';
            }, 300);
        });
    }

    const addServiceBtn = document.getElementById('add-treat-btn');
    const servicesList = document.getElementById('treats-list');
    
    if (addServiceBtn && servicesList) {
        addServiceBtn.addEventListener('click', function() {
            if (serviceIndex < newServices.length) {
                const newListItem = document.createElement('li');
                newListItem.textContent = newServices[serviceIndex];
                
                newListItem.style.opacity = '0';
                newListItem.style.transform = 'translateY(-20px)';
                
                servicesList.appendChild(newListItem);
                
                setTimeout(() => {
                    newListItem.style.transition = 'all 0.5s ease';
                    newListItem.style.opacity = '1';
                    newListItem.style.transform = 'translateY(0)';
                }, 10);
                
                serviceIndex++;
                
                if (serviceIndex >= newServices.length) {
                    addServiceBtn.textContent = "All services added! 🎉";
                    addServiceBtn.disabled = true;
                    addServiceBtn.style.opacity = '0.6';
                }
            }
        });
    }
    
    const addInfoBtn = document.getElementById('add-info-btn');
    const aboutList = document.getElementById('about-list');
    
    if (addInfoBtn && aboutList) {
        addInfoBtn.addEventListener('click', function() {
            if (infoIndex < newPersonalInfo.length) {
                const newListItem = document.createElement('li');
                newListItem.textContent = newPersonalInfo[infoIndex];
                
                newListItem.style.opacity = '0';
                newListItem.style.transform = 'translateY(-20px)';
                
                aboutList.appendChild(newListItem);
                
                setTimeout(() => {
                    newListItem.style.transition = 'all 0.5s ease';
                    newListItem.style.opacity = '1';
                    newListItem.style.transform = 'translateY(0)';
                }, 10);
                
                infoIndex++;
                
                if (infoIndex >= newPersonalInfo.length) {
                    addInfoBtn.textContent = "All info added! 🎉";
                    addInfoBtn.disabled = true;
                    addInfoBtn.style.opacity = '0.6';
                }
            }
        });
    }

    const removeItemBtn = document.getElementById('remove-item-btn');
    
    if (removeItemBtn) {
        removeItemBtn.addEventListener('click', function() {
            const removableItems = document.querySelectorAll('.removable-item');
            
            if (removableItems.length > 0) {
                const lastItem = removableItems[removableItems.length - 1];
                
                lastItem.style.transition = 'all 0.5s ease';
                lastItem.style.transform = 'scale(0.8) rotate(10deg)';
                lastItem.style.opacity = '0';
                
                setTimeout(() => {
                    lastItem.remove();
                    
                    const remainingItems = document.querySelectorAll('.removable-item');
                    if (remainingItems.length === 0) {
                        removeItemBtn.textContent = "Nothing left to remove! 🙈";
                        removeItemBtn.disabled = true;
                        removeItemBtn.style.opacity = '0.6';
                    }
                }, 500);
                
            } else {
                const serviceItems = servicesList.querySelectorAll('li');
                const aboutItems = aboutList ? aboutList.querySelectorAll('li') : [];
                
                if (serviceItems.length > 3) {
                    const lastServiceItem = serviceItems[serviceItems.length - 1];
                    lastServiceItem.style.transition = 'all 0.3s ease';
                    lastServiceItem.style.transform = 'translateX(-100%)';
                    lastServiceItem.style.opacity = '0';
                    
                    setTimeout(() => {
                        lastServiceItem.remove();
                        
                        if (addServiceBtn && addServiceBtn.disabled) {
                            serviceIndex--;
                            addServiceBtn.disabled = false;
                            addServiceBtn.style.opacity = '1';
                            addServiceBtn.textContent = "Add New Service";
                        }
                    }, 300);
                } else if (aboutItems.length > 3) {
                    const lastAboutItem = aboutItems[aboutItems.length - 1];
                    lastAboutItem.style.transition = 'all 0.3s ease';
                    lastAboutItem.style.transform = 'translateX(-100%)';
                    lastAboutItem.style.opacity = '0';
                    
                    setTimeout(() => {
                        lastAboutItem.remove();
                        
                        if (addInfoBtn && addInfoBtn.disabled) {
                            infoIndex--;
                            addInfoBtn.disabled = false;
                            addInfoBtn.style.opacity = '1';
                            addInfoBtn.textContent = "Add New Info";
                        }
                    }, 300);
                }
            }
        });
    }

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    const tipCards = document.querySelectorAll('.tip-card');
    tipCards.forEach(card => {
        card.addEventListener('click', function() {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '2rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'bounce 1s ease';
            
            this.style.position = 'relative';
            this.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        });
    });

    console.log('📸 Creative Visual Arts - JavaScript loaded successfully! 📸');
    console.log('DOM manipulation features ready:');
    console.log('✅ Text changing functionality');
    console.log('✅ Dynamic list item addition');
    console.log('✅ Element removal functionality');
});

function createConfetti() {
    const colors = ['#ffb3d1', '#ffc0e3', '#e6ccff', '#b3ffe6', '#ffcc99'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = 'fall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 100);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);