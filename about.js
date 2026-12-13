 let cards = document.querySelectorAll('.feature-card');
        cards.forEach(function(card) {
        card.addEventListener('mouseover', function() {
        card.classList.add('card-hover');
        });
       card.addEventListener('mouseout', function() {
        card.classList.remove('card-hover');
        });
       });

    let btu= document.getElementById('but');
    btu.addEventListener('mouseover', function() {
        btu.classList.add('end-btn-hover');
    });
    btu.addEventListener('mouseout',function(){
        btu.classList.remove('end-btn-hover')
    });
