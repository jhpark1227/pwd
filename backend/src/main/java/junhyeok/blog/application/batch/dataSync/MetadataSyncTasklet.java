package junhyeok.blog.application.batch.dataSync;

import java.time.LocalDateTime;
import java.util.List;
import junhyeok.blog.application.BlogDataClient;
import junhyeok.blog.domain.Category;
import junhyeok.blog.domain.CategoryRepository;
import junhyeok.blog.domain.Tag;
import junhyeok.blog.domain.TagRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.scope.context.ChunkContext;
import org.springframework.batch.core.step.StepContribution;
import org.springframework.batch.core.step.tasklet.Tasklet;
import org.springframework.batch.infrastructure.repeat.RepeatStatus;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@StepScope
public class MetadataSyncTasklet implements Tasklet {

    private final LocalDateTime runAt;

    private final CategoryRepository categoryRepository;
    private final TagRepository tagRepository;
    private final BlogDataClient blogDataClient;

    public MetadataSyncTasklet(
            @Value("#{jobParameters['" + PostSyncScheduler.RUN_AT + "']}") LocalDateTime runAt,
            CategoryRepository categoryRepository,
            TagRepository tagRepository,
            BlogDataClient blogDataClient
    ) {
        this.runAt = runAt;
        this.categoryRepository = categoryRepository;
        this.tagRepository = tagRepository;
        this.blogDataClient = blogDataClient;
    }

    @Override
    public RepeatStatus execute(StepContribution contribution, ChunkContext chunkContext) {
        List<Category> categories = blogDataClient.getCategories(runAt);
        List<Tag> tags = blogDataClient.getTags(runAt);

        categoryRepository.saveAll(categories);
        tagRepository.saveAll(tags);
        log.info("카테고리 {}건, 태그 {}건 동기화 완료 (기준 시각: {})", categories.size(), tags.size(), runAt);

        return RepeatStatus.FINISHED;
    }
}
