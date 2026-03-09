 
        let timerDisplay = document.querySelector('.timerDisplay');
        let startBtn = document.getElementById('startBtn');
        let stopBtn = document.getElementById('stopBtn');
        let resetBtn = document.getElementById('resetBtn');
        // let timerInterval;
        // let seconds = 0;
        // let minutes = 0;
        // let hours = 0;

        let msec = 0
        let secs = 0
        let mins = 0
        let hrs = 0
        let timerId = null ;

        startBtn.addEventListener('click', () =>{
            if(timerId != null){
                clearInterval(timerId)
            }
            timerId = setInterval( startTimer,  10)
        })
        stopBtn.addEventListener('click', () =>{
           clearInterval(timerId);
        })
        resetBtn.addEventListener('click', () =>{
           clearInterval(timerId);
           timerDisplay.innerHTML = `00 : 00 : 00`;

        })


        function startTimer(){
            msec++;
            if(msec == 100){
                msec = 0;
                secs++;
                if(secs == 60){
                    secs = 0;
                    mins++;
                    // if(mins == 60){
                    //     mins = 0;
                    //     hrs++;
                    // }
                }
            }

            let msecString = msec < 10 ? `0${msec}` : msec;
            let secsString = secs < 10 ? `0${secs}` : secs;
            let minsString = mins < 10 ? `0${mins}` : mins;

            timerDisplay.innerHTML = `${minsString} : ${secsString} : ${msecString}`

            // let msecString ;
            // if(msec < 10){
            //     msecString = `0${msec}`
            // }else {
            //     msecString = msec
            // }



        }
