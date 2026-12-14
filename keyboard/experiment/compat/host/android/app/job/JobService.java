package android.app.job;

import java.util.concurrent.CompletableFuture;

public abstract class JobService extends android.content.Context {
    public CompletableFuture<Boolean> result;
    public void jobFinished(JobParameters job, boolean retry) { result.complete(retry); }
    public abstract boolean onStartJob(JobParameters job);
    public abstract boolean onStopJob(JobParameters job);
    public void onDestroy() {}
}
