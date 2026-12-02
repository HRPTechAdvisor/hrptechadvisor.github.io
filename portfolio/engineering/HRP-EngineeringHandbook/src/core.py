REQUIRED=('tests','license_review','security_review','documentation','rollback_plan')
def missing_checks(report): return [key for key in REQUIRED if report.get(key) is not True]
def release_ready(report): return not missing_checks(report)
