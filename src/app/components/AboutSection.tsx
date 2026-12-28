import { motion } from "motion/react";
import { User, Briefcase, Mail, MapPin, Github } from "lucide-react";

export function AboutSection() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-gray-500 mb-4"
          >
            01. About
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            안녕하세요,
            <br />
            <span className="text-gray-600 mt-2">저는 유정현입니다.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-600 mb-8 leading-relaxed"
          >
            산업 안전관리 솔루션 회사의 풀스택 개발자입니다.{" "}
            <strong className="text-gray-900">안전관리 솔루션 백엔드와 스마트 글라스 기반 솔루션의 프론트엔드</strong>를 맡고 있습니다.
            프론트엔드 개발자로 입사했지만, 서버 운영 업무도 직접 처리했습니다.
            데브옵스 담당자가 자리를 비웠을 때 공기업 내부망 서버의 인증서를 교체했습니다.
            같은 환경에서 JDK 버전 변경도 맡았습니다.
            에이전트로 개발할 때는{" "}
            <strong className="text-gray-900">제가 정해 둔 작업 절차</strong>를 따릅니다.
            용어와 문서 양식을 미리 정하고, 검증을 통과한 결과만 코드에 반영합니다.
            업계 변화를 따라가기 위해 꾸준히 공부하고 있습니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-3 text-gray-600"
          >
            {[
              { icon: User, text: "풀스택 개발자" },
              { icon: Briefcase, text: "주식회사 와트 재직 중" },
              { icon: MapPin, text: "경기도 성남시" },
              { icon: Mail, text: "dbdb1114@naver.com", href: "mailto:dbdb1114@naver.com" },
              { icon: Github, text: "github.com/dbdb1114", href: "https://github.com/dbdb1114" }
            ].map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <item.icon className="w-5 h-5 text-gray-400" />
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-900 underline-offset-4 hover:underline transition-colors"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="w-80 h-80 rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/my_image.png"
            alt="유정현 프로필 사진"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}