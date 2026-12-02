#import <emapi/emapi.h>

// PSDK 34d518b6 owns the parser and pending command queue on this session.
// Commands and report reads must use the same instance.
@interface EMAPIPrinter (DemoSessionAccess)
@property(nonatomic, readonly) EMAPISession *session;
@end

@implementation EMAPIPrinter (EMAPIDemoReportReading)

- (EMAPIReport *)readNextReportWithError:(NSError **)error
{
    return [self.session readNextReportWithError:error];
}

@end
