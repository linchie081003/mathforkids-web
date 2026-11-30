/* Kamus teks antarmuka EN/ID dan penerjemah soal. */
/* ---------- kamus antarmuka (Cambridge: EN/ID) ---------- */
const UI = {
 back:['Back','Kembali'], exit:['Exit','Keluar'], check:['Check','Periksa'], del:['Delete','Hapus'], hint:['Hint','Petunjuk'],
 nextq:['Next question','Soal berikutnya'], results:['See results','Lihat hasil'], startp:['Start practice','Mulai latihan'],
 what:['What is it?','Apa itu?'], how:['How to do it','Caranya'], remember:['Remember','Ingat'], careful:['Be careful','Hati-hati'],
 tryex:['Try this example together','Coba contoh ini bersama'], firststep:['Show the first step','Lihat langkah pertama'], nextstep:['Show the next step','Lihat langkah berikutnya'],
 of:['of','dari'], step:['Step','Langkah'], answerIs:['The answer is','Jawabannya'], hereHow:['Here is how:','Ini caranya:'], working:['Working:','Cara menghitungnya:'],
 streak:['Streak','Beruntun'], again:['Play again','Main lagi'], other:['Choose another topic','Pilih topik lain'],
 prev:['Previous','Sebelumnya'], nxt:['Next','Berikutnya'], pause:['Pause','Jeda'], replay:['Replay','Putar ulang'], play:['Play','Putar'],
 soundOn:['Sound: on','Suara: nyala'], soundOff:['Sound: off','Suara: mati'], keypad:['Number pad','Papan angka'],
 q1:['Here is the question. Let us solve it step by step.','Ini soalnya. Kita selesaikan langkah demi langkah.'], answer:['Answer','Jawaban'],
 m3:['Excellent! You have mastered this.','Luar biasa! Kamu sudah mahir.'], m2:['Well done! Almost perfect.','Bagus sekali! Sedikit lagi sempurna.'],
 m1:['A good start. Practise again and you will improve.','Awal yang baik. Latihan lagi, pasti naik.'], m0:['That is okay. Read the hints, then try again.','Tidak apa-apa. Baca petunjuknya, lalu coba lagi.'],
 scoreNote:['The score counts correct answers on the first try.','Skor dihitung dari jawaban benar pada percobaan pertama.'],
 howto:['<b>How to play:</b> choose a topic, read the short explanation, then answer 20 questions. Use the hint if you are stuck, and the worked solution shows how it is done. On a computer you can type numbers and press Enter. The <b>Aa</b> button makes the text bigger.','<b>Cara bermain:</b> pilih topik, baca penjelasan singkat, lalu jawab 20 soal. Ada petunjuk kalau bingung dan penjelasan langkah demi langkah. Di komputer kamu bisa mengetik angka dan menekan Enter. Tombol <b>Aa</b> memperbesar huruf.'],
 modeAge:['By age','Menurut usia'], modeAgeSub:['Little · Middle · Advanced','Kecil · Sedang · Lanjut'], modeCam:['Cambridge','Cambridge'], modeCamSub:['Primary · Secondary · IGCSE','Primary · Secondary · IGCSE'],
 about:['Original practice questions that follow Cambridge topic areas. This app is not affiliated with Cambridge University Press & Assessment.','Soal latihan orisinal yang mengikuti area topik Cambridge. Aplikasi ini tidak berafiliasi dengan Cambridge University Press & Assessment.'],
 animFor:['Explanation animation','Animasi penjelasan'], listen:['Read aloud','Baca keras'], pickLevel:['Choose a stage','Pilih jenjang'], langLabel:['Language','Bahasa'],
 history:['My progress','Kemajuanku'], switchP:['Switch player','Ganti pemain'], loading:['Loading…','Memuat…'], noHist:['No practice yet. Pick a topic and start!','Belum ada latihan. Pilih topik dan mulai!'],
 hSessions:['Sessions','Sesi'], hCorrect:['Correct answers','Jawaban benar'], hDays:['Days practised','Hari berlatih'], hTopics:['Per topic','Per topik'], hRecent:['Recent practice','Latihan terakhir'],
 modeLbl:['Mode','Mode'], ageLbl:['Age','Usia'], pickTopic:['Choose a topic','Pilih topik'], mastered:['mastered','dikuasai'],
 d_beginner:['Beginner','Beginner'], d_intermediate:['Intermediate','Intermediate'], d_advanced:['Advanced','Advanced'], d_expert:['Expert','Expert'], d_mixed:['Mixed','Campuran'],
 mixNote:['{n} new questions, easy to hard:','{n} soal baru, dari mudah ke sulit:'],
 lvlWord:['Level','Level'], lvlShort:['Lv','Lv'],
 lvlRule:['Score {up}% or more to level up; below {down}% the level goes down.','Dapat {up}% atau lebih untuk naik level; di bawah {down}% level turun.'],
 lvl_up:['Great! Level up: questions are now Level {lv}.','Hebat! Naik ke Level {lv}: soal berikutnya lebih menantang.'],
 lvl_down:['Level {lv} next time: a little easier to build confidence.','Latihan berikutnya Level {lv}: sedikit lebih mudah supaya makin mantap.'],
 lvl_same:['You stay on Level {lv}.','Tetap di Level {lv}.'],
 lvl_max:['Top level {lv}! Keep it up with new questions.','Level tertinggi {lv}! Pertahankan dengan soal-soal baru.'],
 lvlHowUp:['Get {up}% or more to level up.','Dapatkan {up}% atau lebih untuk naik level.'],
 repeatNote:['You have done almost every question in this topic, so a few came back.','Hampir semua soal topik ini sudah pernah kamu kerjakan, jadi beberapa muncul lagi.'],
 saving:['Saving…','Menyimpan…'],
 boxStep:['Box','Kotak'],
 hPlays:['plays','kali'], hBest:['best','terbaik'], hAvg:['average','rata-rata'], saveFail:['Could not save the score. Check the server.','Skor gagal disimpan. Periksa server.']
};
const EN = () => S.mode==='cam' && LANG==='en';
const u = k => S.mode==='cam' ? UI[k][LANG==='en'?0:1] : UI[k][1];
const SAYEN = {
  sedang:{hi:['Hi, I am Kiko! Ready to collect stars?'],ask:['Come on, you can do it!'],right:['Great! Keep going!','Nice, point scored!','Spot on!'],retry:['Almost! Try again with the hint.'],reveal:['No worries. Study the steps, then carry on.'],hint:['Here is a hint from Kiko.'],learn:['Learn first, then test yourself.']},
  lanjut:{hi:['Welcome. Choose a topic to practise.'],ask:['Work carefully.'],right:['Correct.','Right. Keep the rhythm.'],retry:['Not quite. Check your working.'],reveal:['Study the worked solution.'],hint:['A hint is available below.'],learn:['Review the concept and example before you start.']}
};
function resolveQ(q){ if(!q) return q; const o=Object.assign({},q); o.text=tx(q.text); o.hint=tx(q.hint); o.steps=q.steps.map(tx); if(q.unit) o.unit=tx(q.unit); if(q.ask) o.ask=tx(q.ask); return o; }
function learnOf(t){ if(t.cam){ const l=t.learn; return {idea:tx(l.idea), how:l.how.map(tx), tip:tx(l.tip)}; } return LEARN[t.id]||{idea:t.learn,how:[]}; }
