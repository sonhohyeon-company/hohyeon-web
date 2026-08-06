import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const topics = [
  {
    "group": "Nest 기초",
    "title": "애플리케이션 부트스트랩",
    "description": "NestFactory로 루트 모듈을 만들고 HTTP 서버를 시작합니다.",
    "explanation": "Nest 애플리케이션은 @Module로 구성된 루트 모듈에서 의존성 그래프를 만들고 NestFactory.create로 플랫폼 서버를 시작합니다.",
    "details": [
      "bootstrap 실패를 로깅하고 프로세스가 조용히 남지 않게 처리합니다.",
      "운영에서는 PORT 환경변수, graceful shutdown, proxy와 health check 설정을 함께 구성합니다."
    ],
    "mistake": "listen Promise를 기다리지 않으면 시작 실패를 놓칠 수 있습니다.",
    "practice": "환경변수 PORT를 숫자로 검증하고 기본값 4173을 사용하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{@Get() home(){return {message:\"NestJS 서버가 실행 중입니다.\"}}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}\nbootstrap().catch(error=>{console.error(error);process.exitCode=1});"
  },
  {
    "group": "Nest 기초",
    "title": "Controller와 라우팅",
    "description": "Controller prefix와 HTTP method decorator로 요청 경로를 정의합니다.",
    "explanation": "@Controller는 관련 endpoint를 묶고 @Get, @Post 등은 method와 하위 경로를 연결합니다. Controller는 HTTP 입력과 응답 변환에 집중합니다.",
    "details": [
      "업무 계산과 저장소 접근은 Service로 이동해 transport 책임과 분리합니다.",
      "리소스 이름은 명사 복수형을 사용하고 action 동사보다 HTTP method 의미를 활용합니다."
    ],
    "mistake": "Controller에 DB 쿼리와 긴 업무 규칙을 직접 넣으면 테스트와 재사용이 어려워집니다.",
    "practice": "GET /courses/:id endpoint를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller(\"courses\") class CourseController{@Get() findAll(){return [{id:1,title:\"NestJS\"},{id:2,title:\"DI\"}]}}\n@Controller() class HomeController{@Get() home(){return `<main><h1>Controller</h1><a href=\"/courses\">강좌 API 열기</a></main>`}}\n@Module({controllers:[HomeController,CourseController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "Nest 기초",
    "title": "경로 매개변수와 Query",
    "description": "Param과 Query 입력을 읽고 허용 범위를 검증합니다.",
    "explanation": "@Param은 경로 segment, @Query는 query string을 주입합니다. 둘 다 외부 문자열 입력이므로 숫자 변환과 형식·범위 검증이 필요합니다.",
    "details": [
      "ParseIntPipe 같은 내장 Pipe로 변환과 실패 응답을 일관되게 만듭니다.",
      "정렬 열과 방향은 허용 목록에서 선택하고 쿼리 문자열을 DB 문장에 직접 연결하지 않습니다."
    ],
    "mistake": "TypeScript의 id:number 표기만으로 HTTP 문자열이 자동 변환된다고 생각하지 마세요.",
    "practice": "limit query에 DefaultValuePipe와 ParseIntPipe를 적용하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module,Param,ParseIntPipe,Query} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller(\"courses\") class CourseController{@Get(\":id\") findOne(@Param(\"id\",ParseIntPipe) id:number,@Query(\"view\") view=\"summary\"){return {id,view,title:\"NestJS 강좌\"}}}\n@Controller() class HomeController{@Get() home(){return `<main><a href=\"/courses/7?view=detail\">강좌 7 조회</a></main>`}}\n@Module({controllers:[HomeController,CourseController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "입력과 서비스",
    "title": "DTO와 ValidationPipe",
    "description": "요청 본문을 DTO 계약과 전역 검증 Pipe로 보호합니다.",
    "explanation": "DTO class에 class-validator 규칙을 선언하고 ValidationPipe를 적용하면 Controller 전에 형식 오류를 400으로 거절할 수 있습니다.",
    "details": [
      "whitelist는 선언되지 않은 속성을 제거하고 forbidNonWhitelisted는 예상 밖 필드를 오류로 처리합니다.",
      "검증을 통과해도 현재 사용자 권한, 중복, 재고 같은 업무 규칙은 Service에서 다시 확인합니다."
    ],
    "mistake": "DTO 타입 표기만으로 런타임 JSON이 검증되지는 않습니다.",
    "practice": "description 선택 필드와 최대 길이 규칙을 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Body,Controller,Get,Module,Post,ValidationPipe} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nimport {IsString,Length} from \"class-validator\";\nclass CreateCourseDto{@IsString() @Length(2,50) title!:string}\n@Controller(\"courses\") class CourseController{@Post() create(@Body() dto:CreateCourseDto){return {id:1,title:dto.title}}}\n@Controller() class HomeController{@Get() home(){return {hint:\"POST /courses with JSON { title }\",\"validation\":\"2~50자\"}}}\n@Module({controllers:[HomeController,CourseController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "입력과 서비스",
    "title": "Service와 의존성 주입",
    "description": "업무 로직을 Injectable Service로 분리하고 생성자로 주입합니다.",
    "explanation": "@Injectable provider는 모듈 container가 생성하고 필요한 클래스의 생성자에 주입합니다. Controller는 HTTP를, Service는 업무 규칙을 담당합니다.",
    "details": [
      "구체 구현 대신 좁은 책임의 provider에 의존하면 단위 테스트에서 대역을 주입하기 쉽습니다.",
      "provider는 기본 singleton이므로 요청별 변경 상태를 인스턴스 필드에 보관하지 않습니다."
    ],
    "mistake": "new CourseService()로 직접 만들면 Nest 생명주기와 의존성 교체를 우회합니다.",
    "practice": "findOne 메서드와 찾을 수 없음 오류를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Injectable,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Injectable() class CourseService{findAll(){return [{id:1,title:\"NestJS DI\"}]}}\n@Controller(\"courses\") class CourseController{constructor(private readonly courses:CourseService){}@Get() findAll(){return this.courses.findAll()}}\n@Controller() class HomeController{@Get() home(){return `<main><a href=\"/courses\">Service 결과</a></main>`}}\n@Module({controllers:[HomeController,CourseController],providers:[CourseService]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "입력과 서비스",
    "title": "Provider token과 구현 교체",
    "description": "문자열·Symbol token으로 계약과 구현을 분리합니다.",
    "explanation": "인터페이스는 런타임에 사라지므로 custom provider token으로 구현을 등록하고 @Inject로 주입합니다. 테스트와 환경별 adapter 교체에 유용합니다.",
    "details": [
      "token은 충돌을 피하도록 Symbol이나 중앙 상수를 사용합니다.",
      "계약은 업무에 필요한 메서드만 노출하고 특정 DB 라이브러리 타입이 상위 계층으로 새지 않게 합니다."
    ],
    "mistake": "서비스 locator처럼 ModuleRef에서 임의 provider를 찾으면 의존성이 코드에 드러나지 않습니다.",
    "practice": "메모리 구현에 save 메서드를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Inject,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nconst COURSE_REPOSITORY=Symbol(\"COURSE_REPOSITORY\");\nclass MemoryCourseRepository{findAll(){return [{id:1,title:\"Token 기반 저장소\"}]}}\n@Controller() class AppController{constructor(@Inject(COURSE_REPOSITORY) private readonly repo:MemoryCourseRepository){}@Get() home(){return this.repo.findAll()}}\n@Module({controllers:[AppController],providers:[{provide:COURSE_REPOSITORY,useClass:MemoryCourseRepository}]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "모듈과 요청 흐름",
    "title": "Feature Module 경계",
    "description": "관련 Controller와 Provider를 기능 모듈로 묶습니다.",
    "explanation": "Feature Module은 기능의 provider와 controller를 함께 구성하고 외부에 필요한 provider만 exports로 공개합니다. 루트 모듈은 기능 모듈을 조합합니다.",
    "details": [
      "모듈 경계는 기술 계층만이 아니라 업무 기능과 변경 책임을 반영합니다.",
      "순환 의존성이 생기면 forwardRef보다 책임과 데이터 흐름을 먼저 재검토합니다."
    ],
    "mistake": "모든 provider를 Global 모듈에 넣으면 의존성과 초기화 순서가 숨습니다.",
    "practice": "ProgressModule을 추가하고 AppModule에서 함께 import하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Injectable,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Injectable() class CourseService{summary(){return {course:\"NestJS\",progress:60}}}\n@Controller(\"courses\") class CourseController{constructor(private readonly service:CourseService){}@Get() summary(){return this.service.summary()}}\n@Module({controllers:[CourseController],providers:[CourseService],exports:[CourseService]}) class CourseModule{}\n@Controller() class HomeController{@Get() home(){return `<main><a href=\"/courses\">기능 모듈 API</a></main>`}}\n@Module({imports:[CourseModule],controllers:[HomeController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "모듈과 요청 흐름",
    "title": "Custom Pipe 변환",
    "description": "Controller 진입 전에 입력을 변환하고 잘못된 값을 거절합니다.",
    "explanation": "PipeTransform은 route argument를 변환하거나 검증합니다. 재사용되는 형식 규칙을 Pipe로 두면 Controller가 이미 정제된 값을 받습니다.",
    "details": [
      "BadRequestException으로 안정적인 공개 메시지를 제공하고 원본 민감 입력을 로그에 남기지 않습니다.",
      "업무상 존재 여부와 권한 검사는 Service 책임으로 남기고 문자열 형식 검증과 구분합니다."
    ],
    "mistake": "Pipe에서 DB 변경 같은 부수 효과를 수행하지 마세요.",
    "practice": "소문자 slug를 강제하는 SlugPipe를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {BadRequestException,Controller,Get,Module,Param,PipeTransform} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nclass PositiveIdPipe implements PipeTransform<string,number>{transform(value:string){const id=Number(value);if(!Number.isInteger(id)||id<1)throw new BadRequestException(\"id는 양의 정수여야 합니다.\");return id}}\n@Controller() class AppController{@Get() home(){return `<main><a href=\"/courses/3\">올바른 ID</a></main>`}@Get(\"courses/:id\") find(@Param(\"id\",PositiveIdPipe) id:number){return {id,title:\"Pipe 실습\"}}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "모듈과 요청 흐름",
    "title": "Guard와 권한 정책",
    "description": "Handler 실행 전에 요청의 접근 허용 여부를 판단합니다.",
    "explanation": "Guard의 canActivate는 인증 사용자와 metadata를 바탕으로 route 접근을 허용하거나 거절합니다. UI에서 버튼을 숨기는 것과 별개인 서버 보안 경계입니다.",
    "details": [
      "401은 인증되지 않음, 403은 신원은 알지만 권한 부족으로 구분합니다.",
      "실제 사용자는 검증된 세션이나 token에서 얻고 query의 role을 신뢰하지 않습니다."
    ],
    "mistake": "Controller마다 role if문을 복사하면 정책 누락과 변경 불일치가 생깁니다.",
    "practice": "Reflector metadata로 admin route에만 Guard를 적용하세요.",
    "code": "import \"reflect-metadata\";\nimport {CanActivate,Controller,ExecutionContext,Get,Injectable,Module,UseGuards} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Injectable() class DemoAuthGuard implements CanActivate{canActivate(context:ExecutionContext){const req=context.switchToHttp().getRequest();return req.headers[\"x-demo-role\"]===\"admin\"}}\n@Controller() class AppController{@Get() home(){return {hint:\"GET /admin requires x-demo-role: admin\"}}@UseGuards(DemoAuthGuard) @Get(\"admin\") admin(){return {secret:\"관리자 데이터\"}}}\n@Module({controllers:[AppController],providers:[DemoAuthGuard]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "모듈과 요청 흐름",
    "title": "Interceptor 응답 변환",
    "description": "Handler 전후의 공통 로깅과 응답 변환을 구현합니다.",
    "explanation": "Interceptor는 RxJS stream으로 Handler 실행 전후를 감싸며 응답 매핑, 시간 측정, cache 같은 횡단 관심사를 구현합니다.",
    "details": [
      "업무 응답을 무조건 한 형식으로 감싸면 파일·stream·외부 webhook 계약과 충돌할 수 있어 적용 범위를 정합니다.",
      "민감한 요청 body와 응답 전체를 일반 로그에 남기지 않습니다."
    ],
    "mistake": "Interceptor에서 오류를 성공 응답으로 바꾸면 상태 코드와 관측이 왜곡됩니다.",
    "practice": "응답 시간 durationMs를 meta에 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {CallHandler,Controller,ExecutionContext,Get,Injectable,Module,NestInterceptor,UseInterceptors} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nimport {map,Observable} from \"rxjs\";\n@Injectable() class EnvelopeInterceptor implements NestInterceptor{intercept(_context:ExecutionContext,next:CallHandler):Observable<unknown>{return next.handle().pipe(map(data=>({data,meta:{version:1}})))}}\n@Controller() @UseInterceptors(EnvelopeInterceptor) class AppController{@Get() home(){return {title:\"Interceptor\"}}}\n@Module({controllers:[AppController],providers:[EnvelopeInterceptor]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "오류와 설정",
    "title": "Exception Filter",
    "description": "예외를 안정적인 HTTP 오류 계약과 로그 경계로 변환합니다.",
    "explanation": "Exception Filter는 처리되지 않은 예외를 관찰하고 응답을 만들 수 있습니다. HttpException의 공개 정보와 예상 밖 Error의 내부 정보를 구분합니다.",
    "details": [
      "전역 Filter는 correlation id, path, status와 내부 stack을 관측 시스템에 남기되 사용자 응답에는 비밀을 제외합니다.",
      "예상 가능한 업무 실패는 적절한 HttpException이나 결과 타입으로 표현합니다."
    ],
    "mistake": "모든 예외의 message와 stack을 JSON으로 반환하면 내부 구조가 노출됩니다.",
    "practice": "timestamp와 request path를 응답에 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {ArgumentsHost,Catch,Controller,ExceptionFilter,Get,HttpException,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Catch() class SafeFilter implements ExceptionFilter{catch(error:unknown,host:ArgumentsHost){const response=host.switchToHttp().getResponse();const status=error instanceof HttpException?error.getStatus():500;response.status(status).json({status,message:status===500?\"서버 오류가 발생했습니다.\":String((error as Error).message)})}}\n@Controller() class AppController{@Get() home(){throw new Error(\"DB 비밀번호 같은 내부 정보\")}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);app.useGlobalFilters(new SafeFilter());await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "오류와 설정",
    "title": "ConfigModule과 환경 설정",
    "description": "환경변수를 중앙 설정으로 읽고 시작 시 검증합니다.",
    "explanation": "ConfigModule은 환경별 값을 provider로 제공하고 ConfigService로 읽습니다. 비밀 값은 저장소에 넣지 않고 배포 환경에서 주입합니다.",
    "details": [
      "필수 설정 누락과 잘못된 타입은 요청 중간이 아니라 애플리케이션 시작 단계에서 실패시킵니다.",
      "공개 설정과 비밀 설정을 분리하고 로그에 전체 환경변수를 출력하지 않습니다."
    ],
    "mistake": "process.env 값을 여러 파일에서 직접 파싱하면 기본값과 검증 규칙이 달라집니다.",
    "practice": "API_TIMEOUT을 100~10000 범위 정수로 검증하는 factory를 작성하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {ConfigModule,ConfigService} from \"@nestjs/config\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{constructor(private readonly config:ConfigService){}@Get() home(){return {environment:this.config.get(\"NODE_ENV\",\"development\"),secretExposed:false}}}\n@Module({imports:[ConfigModule.forRoot({isGlobal:true})],controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "보안과 데이터",
    "title": "JWT 발급과 검증",
    "description": "서명된 access token의 발급·검증 책임과 한계를 이해합니다.",
    "explanation": "JwtService는 payload를 서명하고 signature, issuer, audience, 만료를 검증합니다. JWT는 암호화가 아니므로 비밀정보를 payload에 넣지 않습니다.",
    "details": [
      "짧은 access token 수명, refresh token 회전·폐기, key 관리와 탈취 대응을 함께 설계합니다.",
      "브라우저 저장 위치는 XSS와 CSRF 위협 모델을 기준으로 결정합니다."
    ],
    "mistake": "decode 결과만 읽고 signature를 verify하지 않으면 위조 token을 신뢰하게 됩니다.",
    "practice": "expiresIn을 짧게 설정하고 issuer와 audience 검증을 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {JwtModule,JwtService} from \"@nestjs/jwt\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{constructor(private readonly jwt:JwtService){}@Get() async home(){const token=await this.jwt.signAsync({sub:\"user-7\",role:\"member\"});const payload=await this.jwt.verifyAsync(token);return {tokenPreview:token.slice(0,24)+\"...\",payload}}}\n@Module({imports:[JwtModule.register({secret:\"demo-only-secret-change-in-production\",signOptions:{expiresIn:\"5m\"}})],controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "보안과 데이터",
    "title": "트랜잭션 경계와 롤백",
    "description": "여러 변경을 하나의 업무 작업으로 묶고 실패 시 취소합니다.",
    "explanation": "트랜잭션은 관련 변경이 전부 성공하거나 모두 취소되게 합니다. Service의 업무 메서드가 경계를 소유하고 repository가 같은 transaction context를 사용해야 합니다.",
    "details": [
      "외부 API와 사용자 대기를 transaction 안에 두지 않아 lock 시간을 짧게 유지합니다.",
      "deadlock과 serialization failure는 idempotency를 고려해 제한적으로 재시도합니다."
    ],
    "mistake": "첫 변경 뒤 예외를 삼키고 성공 응답을 보내면 데이터 일관성이 깨집니다.",
    "practice": "잔액보다 큰 이체에서 rollback 결과가 유지되는지 바꾸어 확인하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Injectable,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Injectable() class TransferService{private balances={a:100,b:50};transfer(amount:number){const before={...this.balances};try{if(amount>this.balances.a)throw new Error(\"잔액 부족\");this.balances.a-=amount;this.balances.b+=amount;return {ok:true,balances:this.balances}}catch(error){this.balances=before;return {ok:false,message:(error as Error).message,balances:this.balances}}}}\n@Controller() class AppController{constructor(private readonly service:TransferService){}@Get() home(){return this.service.transfer(120)}}\n@Module({controllers:[AppController],providers:[TransferService]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "운영 품질",
    "title": "구조화 로깅과 요청 맥락",
    "description": "검색 가능한 필드와 correlation id로 요청 흐름을 추적합니다.",
    "explanation": "운영 로그는 문자열 조각보다 event, requestId, route, duration, result 같은 구조화 필드를 사용합니다. 개인정보와 token은 마스킹하거나 기록하지 않습니다.",
    "details": [
      "로그 수준을 목적에 맞게 사용하고 같은 오류를 여러 계층에서 중복 기록하지 않습니다.",
      "request id를 downstream 호출에 전달해 분산 흐름을 연결합니다."
    ],
    "mistake": "요청 header와 body 전체를 기록하면 인증정보와 개인정보가 로그에 남을 수 있습니다.",
    "practice": "Interceptor로 durationMs와 status를 기록하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Logger,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{private readonly logger=new Logger(AppController.name);@Get() home(){const requestId=crypto.randomUUID();this.logger.log({event:\"course.list\",requestId,count:2});return {requestId,items:[\"NestJS\",\"Testing\"]}}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule,{logger:[\"log\",\"warn\",\"error\"]});await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "운영 품질",
    "title": "Health Check 계약",
    "description": "프로세스 생존과 의존성 준비 상태를 구분합니다.",
    "explanation": "liveness는 프로세스 재시작 필요 여부, readiness는 현재 트래픽을 받을 준비가 됐는지 나타냅니다. DB와 필수 broker 상태는 readiness에서 제한 시간과 함께 확인합니다.",
    "details": [
      "외부 의존성 하나의 일시 실패가 전체 pod 재시작 폭주로 이어지지 않게 probe 의미를 구분합니다.",
      "응답에는 비밀 연결 문자열이나 내부 topology를 노출하지 않습니다."
    ],
    "mistake": "health endpoint에서 무제한 DB 쿼리를 실행하면 장애 때 probe가 부하를 키웁니다.",
    "practice": "ready=false일 때 HTTP 503을 반환하도록 endpoint를 분리하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller(\"health\") class HealthController{@Get(\"live\") live(){return {status:\"ok\"}}@Get(\"ready\") ready(){const checks={database:\"up\",memory:\"ok\"};return {status:Object.values(checks).every(v=>v===\"up\"||v===\"ok\")?\"ready\":\"not-ready\",checks}}}\n@Controller() class HomeController{@Get() home(){return `<main><a href=\"/health/live\">Liveness</a> <a href=\"/health/ready\">Readiness</a></main>`}}\n@Module({controllers:[HomeController,HealthController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "운영 품질",
    "title": "업무 규칙 단위 테스트 설계",
    "description": "Nest container 없이 순수 Service 규칙의 경계값을 검증합니다.",
    "explanation": "의존성이 없는 업무 규칙은 일반 class로 빠르게 테스트하고, provider wiring이 필요한 경우 TestingModule로 실제 Nest 구성을 검증합니다.",
    "details": [
      "정상값뿐 아니라 0, 최대값, 범위 밖 값과 예상 예외를 검사합니다.",
      "Controller e2e 테스트는 HTTP status, validation, auth와 응답 schema를 확인하고 외부 시스템은 통제된 대역을 사용합니다."
    ],
    "mistake": "구현 내부 private 호출 횟수만 검사하면 리팩터링에 취약하고 업무 계약을 놓칩니다.",
    "practice": "discount 100과 101 경계 테스트를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nclass PriceService{discount(price:number,rate:number){if(price<0||rate<0||rate>100)throw new RangeError(\"잘못된 범위\");return price*(100-rate)/100}}\nfunction test(name:string,run:()=>void){try{run();return {name,passed:true}}catch(error){return {name,passed:false,error:(error as Error).message}}}\n@Controller() class AppController{@Get() home(){const service=new PriceService();return [test(\"10% 할인\",()=>{if(service.discount(10000,10)!==9000)throw new Error(\"기대값 불일치\")}),test(\"음수 거절\",()=>{try{service.discount(-1,10);throw new Error(\"예외 없음\")}catch(e){if(!(e instanceof RangeError))throw e}})]}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "group": "실무 프로젝트",
    "title": "강좌 등록 API",
    "description": "DTO·Service·중복 검사·HTTP 상태를 하나의 업무 API로 통합합니다.",
    "explanation": "Controller는 입력과 HTTP를 처리하고 Service는 중복과 생성 규칙을 담당합니다. DTO 검증과 업무 충돌을 서로 다른 오류로 반환합니다.",
    "details": [
      "실제 저장소에서는 unique constraint를 최종 방어선으로 두고 race condition의 충돌을 409로 변환합니다.",
      "인증 사용자와 조직 범위를 Service와 repository query에 전달해 tenant 경계를 지킵니다."
    ],
    "mistake": "먼저 SELECT로 중복 확인한 것만 믿으면 동시 요청 사이에 같은 값이 입력될 수 있습니다.",
    "practice": "DELETE endpoint와 존재하지 않는 id의 404 처리를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Body,ConflictException,Controller,Get,Injectable,Module,Post,ValidationPipe} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nimport {IsString,Length} from \"class-validator\";\nclass CreateCourseDto{@IsString() @Length(2,50) title!:string}\n@Injectable() class CourseService{private items=[{id:1,title:\"NestJS\"}];findAll(){return this.items}create(title:string){if(this.items.some(x=>x.title===title))throw new ConflictException(\"같은 제목이 있습니다.\");const item={id:this.items.length+1,title};this.items.push(item);return item}}\n@Controller(\"courses\") class CourseController{constructor(private readonly service:CourseService){}@Get() all(){return this.service.findAll()}@Post() create(@Body() dto:CreateCourseDto){return this.service.create(dto.title)}}\n@Controller() class HomeController{@Get() home(){return `<main><h1>강좌 API</h1><a href=\"/courses\">목록 조회</a><p>POST /courses { \"title\": \"새 강좌\" }</p></main>`}}\n@Module({controllers:[HomeController,CourseController],providers:[CourseService]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true}));await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  }
] satisfies FrameworkTopic[];

export const nestLessons = frameworkLessons("NESTJS", topics);

