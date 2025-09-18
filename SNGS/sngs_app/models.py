from django.db import models
from django.utils import timezone

class EventMaster(models.Model):
    event_id = models.AutoField(primary_key=True, db_column='EventId')
    heading = models.CharField(max_length=200, null=True, blank=True, db_column='Heading')
    caption = models.CharField(max_length=500, null=True, blank=True, db_column='Caption')
    description = models.TextField(max_length=2000, null=True, blank=True, db_column='Description')
    main_image = models.TextField(null=True, blank=True, db_column='MainImage')
    additional_images = models.TextField(null=True, blank=True, db_column='AdditionalImages')
    event_time = models.DateTimeField(db_column='EventTime')
    event_plan = models.CharField(max_length=1000, null=True, blank=True, db_column='EventPlan')
    event_location = models.CharField(max_length=200, null=True, blank=True, db_column='EventLocation')
    status = models.SmallIntegerField(db_column='Status')
    created_by = models.CharField(max_length=256, null=True, blank=True, db_column='CreatedBy')
    created_date = models.DateTimeField(db_column='CreatedDate')
    modified_by = models.CharField(max_length=256, null=True, blank=True, db_column='ModifiedBy')
    modified_date = models.DateTimeField(null=True, blank=True, db_column='ModifiedDate')
    company_id = models.IntegerField(db_column='CompanyId')
    category_type_ids = models.CharField(max_length=255, null=True, blank=True, db_column='CategoryTypeIds')

    class Meta:
        db_table = 'EVENTMASTER'
        managed = False  # Since this is an existing table

    def __str__(self):
        return self.heading or f"Event {self.event_id}"

    @property
    def is_future_event(self):
        return self.event_time > timezone.now()

class GalleryMaster(models.Model):
    gallery_id = models.AutoField(primary_key=True, db_column='GalleryId')
    heading = models.CharField(max_length=200, null=True, blank=True, db_column='Heading')
    caption = models.CharField(max_length=500, null=True, blank=True, db_column='Caption')
    description = models.TextField(max_length=2000, null=True, blank=True, db_column='Description')
    main_image = models.TextField(null=True, blank=True, db_column='MainImage')
    additional_images = models.TextField(null=True, blank=True, db_column='AdditionalImages')
    category = models.CharField(max_length=100, null=True, blank=True, db_column='Category')
    status = models.SmallIntegerField(db_column='Status')
    created_by = models.CharField(max_length=256, null=True, blank=True, db_column='CreatedBy')
    created_date = models.DateTimeField(db_column='CreatedDate')
    modified_by = models.CharField(max_length=256, null=True, blank=True, db_column='ModifiedBy')
    modified_date = models.DateTimeField(null=True, blank=True, db_column='ModifiedDate')
    company_id = models.IntegerField(db_column='CompanyId')
    category_type_ids = models.CharField(max_length=255, null=True, blank=True, db_column='CategoryTypeIds')

    class Meta:
        db_table = 'GALLERYMASTER'
        managed = False  # Since this is an existing table

    def __str__(self):
        return self.heading or f"Gallery {self.gallery_id}"
