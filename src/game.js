import Phaser from 'phaser';
class Play extends Phaser.Scene { create(){ this.add.text(20,20,'Phaser ' + Phaser.VERSION,{color:'#ff0'}); const b = this.add.circle(200,200,30,0x66ccff); this.tweens.add({targets:b,x:300,y:400,yoyo:true,repeat:-1,duration:800}); } }
new Phaser.Game({type: Phaser.AUTO, width: 400, height: 700, backgroundColor:'#222', scale:{mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH}, scene: Play});
