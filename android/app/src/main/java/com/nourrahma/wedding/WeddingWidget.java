package com.nourrahma.wedding;
import android.app.*; import android.appwidget.*; import android.content.*; import android.os.SystemClock; import android.view.View; import android.widget.RemoteViews;
public class WeddingWidget extends AppWidgetProvider {
 static final long TARGET = 1805493600000L;
 static final String FINISH="com.nourrahma.wedding.FINISH";
 @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
  long left=Math.max(0,TARGET-System.currentTimeMillis());
  for(int id:ids){
   RemoteViews v=new RemoteViews(c.getPackageName(),R.layout.widget);
   v.setTextViewText(R.id.widget_days,left==0?"♡":Long.toString((left+86399999)/86400000));
   v.setTextViewText(R.id.widget_day_label,left==0?"بدأت حكايتنا":"يوم تقريبًا");
   v.setViewVisibility(R.id.widget_clock_group,left==0?View.GONE:View.VISIBLE);
   v.setChronometerCountDown(R.id.widget_timer,true);
   v.setChronometer(R.id.widget_timer,SystemClock.elapsedRealtime()+left,null,left>0);
   v.setOnClickPendingIntent(R.id.widget_root,PendingIntent.getActivity(c,0,new Intent(c,MainActivity.class),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE));
   m.updateAppWidget(id,v);
  }
  if(left>0 && ids.length>0){AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,TARGET,alarm(c));}
 }
 static PendingIntent alarm(Context c){return PendingIntent.getBroadcast(c,1,new Intent(c,WeddingWidget.class).setAction(FINISH),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);}
 @Override public void onReceive(Context c,Intent i){super.onReceive(c,i);String a=i.getAction();if(FINISH.equals(a)||Intent.ACTION_TIME_CHANGED.equals(a)||Intent.ACTION_TIMEZONE_CHANGED.equals(a)||Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)){AppWidgetManager m=AppWidgetManager.getInstance(c);onUpdate(c,m,m.getAppWidgetIds(new ComponentName(c,WeddingWidget.class)));}}
 @Override public void onAppWidgetOptionsChanged(Context c,AppWidgetManager m,int id,android.os.Bundle opts){onUpdate(c,m,new int[]{id});}
 @Override public void onDisabled(Context c){((AlarmManager)c.getSystemService(Context.ALARM_SERVICE)).cancel(alarm(c));}
}